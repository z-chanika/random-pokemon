import { useState, useEffect } from 'react'
type PokemonType = { type: { name: string } }
type Stat = { stat: { name: string }; base_stat: number }

interface Pokemon {
  id: number
  name: string
  sprites: { other: { 'official-artwork': { front_default: string } } }
  types: PokemonType[]
  stats: Stat[]
  height: number
  weight: number
}

const TYPE_COLORS: Record<string, string> = {
  fire: 'bg-orange-400', water: 'bg-blue-400', grass: 'bg-green-400',
  electric: 'bg-yellow-300', psychic: 'bg-pink-400', ice: 'bg-cyan-300',
  dragon: 'bg-indigo-500', dark: 'bg-gray-700', fairy: 'bg-pink-300',
  fighting: 'bg-red-500', flying: 'bg-sky-300', poison: 'bg-purple-400',
  ground: 'bg-yellow-600', rock: 'bg-yellow-700', bug: 'bg-lime-400',
  ghost: 'bg-purple-700', steel: 'bg-gray-400', normal: 'bg-gray-300',
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP', attack: 'こうげき', defense: 'ぼうぎょ',
  'special-attack': 'とくこう', 'special-defense': 'とくぼう', speed: 'すばやさ',
}

export default function App() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [loading, setLoading] = useState(false)

  async function fetchRandom() {
    setLoading(true)
    const id = Math.floor(Math.random() * 1025) + 1
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    const data = await res.json()
    setPokemon(data)
    setLoading(false)
  }

  useEffect(() => { fetchRandom() }, [])

  const artwork = pokemon?.sprites.other['official-artwork'].front_default

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-red-600 mb-2 tracking-tight">ポケモン図鑑</h1>
      <p className="text-gray-500 mb-8 text-sm">クリックしてランダムなポケモンを召喚！</p>

      <div className="bg-white rounded-3xl shadow-xl w-full max-w-sm p-8 flex flex-col items-center gap-4">
        {loading ? (
          <div className="flex flex-col items-center gap-4 h-72 justify-center">
            <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400 text-sm">読み込み中...</p>
          </div>
        ) : pokemon ? (
          <>
            <p className="text-gray-400 text-xs font-mono">#{String(pokemon.id).padStart(3, '0')}</p>
            <img
              src={artwork ?? ''}
              alt={pokemon.name}
              className="w-48 h-48 object-contain drop-shadow-lg"
            />
            <h2 className="text-2xl font-bold capitalize text-gray-800">{pokemon.name}</h2>

            <div className="flex gap-2">
              {pokemon.types.map(({ type }) => (
                <span
                  key={type.name}
                  className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${TYPE_COLORS[type.name] ?? 'bg-gray-400'}`}
                >
                  {type.name}
                </span>
              ))}
            </div>

            <div className="text-xs text-gray-400 flex gap-4">
              <span>身長 {(pokemon.height / 10).toFixed(1)}m</span>
              <span>体重 {(pokemon.weight / 10).toFixed(1)}kg</span>
            </div>

            <div className="w-full mt-2 space-y-2">
              {pokemon.stats.map(({ stat, base_stat }) => (
                <div key={stat.name} className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-16 text-right shrink-0">
                    {STAT_LABELS[stat.name] ?? stat.name}
                  </span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-red-400 transition-all duration-500"
                      style={{ width: `${Math.min(100, (base_stat / 255) * 100)}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-gray-600 w-8">{base_stat}</span>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>

      <button
        onClick={fetchRandom}
        disabled={loading}
        className="mt-8 px-8 py-4 bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white font-bold text-lg rounded-full shadow-lg transition-all active:scale-95 cursor-pointer"
      >
        {loading ? '読み込み中...' : 'ランダムを引く！'}
      </button>
    </div>
  )
}
