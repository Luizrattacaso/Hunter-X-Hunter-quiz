import CharacterSprite from './CharacterSprite.jsx'

export default function CharacterCard({ character }) {
  return (
    <li className="char-card">
      <div className="char-frame">
        <CharacterSprite spriteId={character.sprite} scale={3} label={`Pixel art de ${character.name}`} />
      </div>
      <div className="char-info">
        <strong className="char-name">{character.name}</strong>
        {character.original && <span className="tag">original</span>}
        <p className="char-note">{character.note}</p>
      </div>
    </li>
  )
}
