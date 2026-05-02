import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import type { Animal } from '../types';
import AnimalForm from '../components/ProductForm';

interface Props {
  user: User | null;
}

export default function AnimalListView({ user }: Props) {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Animal | null>(null);

  useEffect(() => {
    fetchAnimals();
  }, []);

  async function fetchAnimals() {
    setLoading(true);
    setError(null);

    // TODO: Replace 'products' with your actual table name, and replace
    // Product with your type. Order however makes sense for your data.
    //
    // const { data, error } = await supabase
    //   .from('products')
    //   .select('*')
    //   .order('created_at', { ascending: false });
    //
    // if (error) setError(error.message);
    // else setProducts(data ?? []);

    const { data, error } = await supabase
       .from('animals')
       .select('*')
       .order('created_at', { ascending: false });
    
     if (error) setError(error.message);
     else setAnimals(data ?? []);

    setLoading(false);
  }

  async function handleAdd(data: Partial<Animal>) {
    if (!user) return;

    // TODO: Insert into your table. Remember to include user_id so your
    // RLS policy can check ownership on later updates/deletes.
    //
    // const { error } = await supabase
    //   .from('products')
    //   .insert([{ ...data, user_id: user.id }]);
    //
    // if (error) { alert(error.message); return; }
    // setShowForm(false);
    // fetchProducts();

    const { error } = await supabase
       .from('animals')
       .insert([{ ...data, user_id: user.id }]);
    
     if (error) { alert(error.message); return; }
     setShowForm(false);
     fetchAnimals();

    console.log('Add:', data);
  }

  async function handleEdit(data: Partial<Animal>) {
    if (!editing) return;

    // TODO: Update the row by id.
    //
    // const { error } = await supabase
    //   .from('products')
    //   .update(data)
    //   .eq('id', editing.id);
    //
    // if (error) { alert(error.message); return; }
    // setEditing(null);
    // fetchProducts();

    const { error } = await supabase
      .from('animals')
      .update(data)
      .eq('id', editing.id);
    
      if (error) { alert(error.message); return; }
        setEditing(null);
        fetchAnimals();

    console.log('Edit:', editing.id, data);
  }

  async function handleDelete(id: number) {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;

    // TODO: Delete the row by id.
    //
    // const { error } = await supabase.from('products').delete().eq('id', id);
    // if (error) { alert(error.message); return; }
    // fetchProducts();

      const { error } = await supabase.from('animals').delete().eq('id', id);
      if (error) { alert(error.message); return; }
        fetchAnimals();

    console.log('Delete:', id);
  }

  if (loading) return <p>Loading animals...</p>;
  if (error) return <p className="error">Failed to load: {error}</p>;

  if (showForm || editing) {
    return (
      <AnimalForm
        animal={editing}
        onSave={editing ? handleEdit : handleAdd}
        onCancel={() => {
          setShowForm(false);
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h1 style={{ flex: 1 }}>Animals</h1>
        {/* Only signed-in users see the Add button. RLS enforces the real rule
            at the database level — this UI check just hides the affordance. */}
        {user && (
          <button className="primary" onClick={() => setShowForm(true)}>
            + Add New
          </button>
        )}
      </div>
        
    <div className='container'>
        {animals.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>
            No animals yet. {user ? 'Click “Add New” to create one.' : 'Sign in to add the first one.'}
          </p>
        ) : (
          animals.map((p) => (
            <div key={p.id} className="card">
              {/* TODO: Render all of your fields here.
                  Example:
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <p>Platform: {p.platform} · Rating: {p.rating}/10</p>
              */
                <div>
                  <h2 style={{color: 'rgba(63, 68, 63, 0.73)'}}>{p.name}</h2>
                  <p>
                  <strong>Personality:</strong> {p.personality} · <strong>Species:</strong> {p.species} · <strong>Age:</strong> {p.age} · <strong>Enclosure:</strong> {p.enclosure}</p>
                </div>
              }
              <p>Animal #{p.id}</p>

              {user && (
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button onClick={() => setEditing(p)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
