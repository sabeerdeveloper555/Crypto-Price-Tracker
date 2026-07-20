import { useState, useEffect } from 'react';

function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  
  // State for Dark/Light theme (defaults to dark)
  const [darkMode, setDarkMode] = useState(true);

  // THIS IS THE FIX: Apply the 'dark' class directly to the <html> tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false'
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch crypto data. Please try again later.');
        }
        
        const data = await response.json();
        setCoins(data);
        setError(null);
      } catch (err) {
        setError(err.message || 'Something went wrong. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    // Removed the template string ${darkMode ? 'dark' : ''} from here
    <div className="min-h-screen bg-orange-50 dark:bg-zinc-900 transition-colors duration-300 font-sans">
      <div className="max-w-4xl mx-auto p-6">
        <header className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold text-orange-500 dark:text-orange-400 mb-1">
              Crypto Price Tracker
            </h1>
            <p className="text-orange-400/80 dark:text-zinc-400 font-medium">
              Task by Neurofive Solutions
            </p>
          </div>
          
          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-5 py-2 rounded-full bg-white dark:bg-zinc-800 text-orange-500 dark:text-orange-400 font-semibold flex items-center gap-2 hover:bg-orange-100 dark:hover:bg-zinc-700 transition-colors shadow-sm border border-orange-200 dark:border-zinc-700"
          >
            {darkMode ? (
              <>☀️ Light Mode</>
            ) : (
              <>🌙 Dark Mode</>
            )}
          </button>
        </header>

        {/* Search / Filter Input */}
        <div className="mb-8 flex justify-center">
          <input
            type="text"
            placeholder="Search a cryptocurrency (e.g., Bitcoin, BTC)..."
            className="w-full max-w-md p-3 rounded-xl bg-white dark:bg-zinc-800 border-2 border-orange-200 dark:border-zinc-700 focus:outline-none focus:border-orange-500 text-zinc-800 dark:text-white shadow-sm transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col justify-center items-center py-10 text-orange-500 dark:text-orange-400">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-orange-500 mb-4"></div>
            <p className="text-lg font-medium">Loading latest prices...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 dark:bg-red-500/10 border border-red-300 dark:border-red-500/50 text-red-600 dark:text-red-400 p-4 rounded-xl text-center">
            <h2 className="font-bold text-xl mb-2">Oops! Something went wrong.</h2>
            <p>{error}</p>
          </div>
        )}

        {/* Data Display */}
        {!loading && !error && (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredCoins.length > 0 ? (
              filteredCoins.map((coin) => (
                <div 
                  key={coin.id} 
                  className="bg-white dark:bg-zinc-800 p-4 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md border border-orange-100 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-zinc-700/50 transition-all duration-300"
                >
                  <div className="flex items-center">
                    <img src={coin.image} alt={coin.name} className="w-10 h-10 mr-4" />
                    <div>
                      <h2 className="text-lg font-bold text-zinc-900 dark:text-white">{coin.name}</h2>
                      <p className="text-orange-500/70 dark:text-zinc-500 uppercase font-semibold text-sm">{coin.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-zinc-900 dark:text-orange-400">
                      ${coin.current_price.toLocaleString()}
                    </p>
                    <p className={`text-sm font-semibold ${coin.price_change_percentage_24h < 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {coin.price_change_percentage_24h?.toFixed(2)}% (24h)
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-orange-500/70 dark:text-zinc-500 col-span-2 text-lg">
                No cryptocurrencies found matching "{search}".
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;