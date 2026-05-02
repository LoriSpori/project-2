import { useState } from 'react';
import type { Animal } from '../types';

interface Props {
  animal: Animal | null;
  onSave: (data: Partial<Animal>) => void;
  onCancel: () => void;
}

export default function AnimalForm({ animal, onSave, onCancel }: Props) {
  // TODO: Add one useState per field in your Product type. When editing, seed
  // each state value from `product` so the form is pre-populated.
  //
  // Example:
  // const [title, setTitle] = useState(product?.title ?? '');
  // const [rating, setRating] = useState(product?.rating ?? 0);

  const [name, setName] = useState(animal?.name ?? '');
  const [personality, setPersonality] = useState(animal?.personality ?? '');
  const [species, setSpecies] = useState(animal?.species ?? '');
  const [age, setAge] = useState(animal?.age ?? 0);
  const [enclosure, setEnclosure] = useState(animal?.enclosure ?? 1);

  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    // TODO: Validate required fields, then call onSave with them.
    //
    // if (!title.trim()) {
    //   setError('Title is required');
    //   return;
    // }
    // onSave({ title, rating, ... });

    if (!name.trim()) {
       setError('Name is required');
       return;
     }

    if (!species.trim()) {
       setError('Species is required');
       return;
     }

     onSave({ name, personality, species, age, enclosure});
  }

  return (
    <div className='cardForm'>
      <h2>{animal ? 'Edit Animal' : 'Add New Animal'}</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} style={{ maxWidth: 520 }}>
        {/* TODO: Add one labeled <input> per field.

            <label>
              Title
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label>
              Rating
              <input
                type="number"
                min={0}
                max={10}
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              />
            </label>
        */
            <label>
              Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              Personality
              <input
                type="text"
                value={personality}
                onChange={(e) => setPersonality(e.target.value)}
                required
              />
              Species
              <input
                type="text"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                required
              />
              Age
              <input
                type="number"
                min={0}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
              />
              Enclosure
              <input
                type="number"
                min={1}
                max={5}
                value={enclosure}
                onChange={(e) => setEnclosure(Number(e.target.value))}
              />
            </label>
        }

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="primary" type="submit">
            {animal ? 'Save Changes' : 'Add Animal'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
