import { useState, useEffect } from 'react'

function App() {
  const [joke, setJoke] = useState(null)
  const [dog, setDog] = useState(null)

  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then((res) => res.json())
      .then((data) => {
        setJoke(data)
      })
  }, [])

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((res) => res.json())
      .then((data) => {
        setDog(data)
      })
  }, [])

  if(!joke) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500">
        <div className="bg-white rounded-xl p-8 shadow-2xl">
          <p className="text-2xl font-semibold text-gray-800 animate-pulse">
            🤔 Загрузка...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-105 duration-300">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
            <h1 className="text-white text-2xl font-bold text-center">
              😂 Случайный анекдот
            </h1>
          </div>
          
          <div className="p-8 space-y-6">
            <div className="border-l-4 border-indigo-500 pl-4">
              <p className="text-indigo-600 text-sm font-semibold uppercase tracking-wide">
                Вопрос/Ситуация
              </p>
              <p className="text-gray-800 text-xl font-medium mt-2">
                {joke.setup}
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-gray-500 text-sm">🤣</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4">
              <p className="text-purple-600 text-sm font-semibold uppercase tracking-wide">
                Ответ
              </p>
              <p className="text-gray-900 text-xl font-bold mt-2">
                {joke.punchline}
              </p>
            </div>

            {dog && (
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide text-center mb-3">
                  🐶 А вот и пёсель для настроения
                </p>
                <img 
                  src={dog.message} 
                  alt="Random dog"
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />
              </div>
            )}
          </div>
          
          <div className="px-8 pb-8">
            <button
              onClick={() => {
                setJoke(null)
                fetch("https://official-joke-api.appspot.com/random_joke")
                  .then((res) => res.json())
                  .then((data) => setJoke(data))
                fetch("https://dog.ceo/api/breeds/image/random")
                  .then((res) => res.json())
                  .then((data) => setDog(data))
              }}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-indigo-600 hover:to-purple-600 transform transition-all hover:scale-105 shadow-lg"
            >
              🔄 Новый анекдот и новая собака
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App