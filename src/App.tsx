import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from './lib/supabase';
import type { View } from './types';
import NavBar from './components/NavBar';
import HomeView from './pages/HomeView';
import ProductListView from './pages/ProductListView';
import SignInView from './pages/SignInView';
import SignUpView from './pages/SignUpView';

type Animal = {
  id: number;
  created_at?: string;
  user_id: string;
  name: string;
  personality?: string;
  species: string;
  age: number;
  enclosure: number;
};

export default function App() {
  // The current "page" is just a piece of state. This is the Option A
  // navigation pattern from the Project 2 assignment: no router, just a
  // conditional render keyed off a string.
  const [view, setView] = useState<View>('home');
  const [user, setUser] = useState<User | null>(null);
  const [animals, setAnimals] = useState<Animal[]>([]); //animals list

  const [name, setName] = useState('');
  const [personality, setPersonality] = useState('');
  const [species, setSpecies] = useState('');
  const [age, setAge] = useState('');
  const [enclosure, setEnclosure] = useState('');

  const fetchAnimals = async () => {
  const { data, error } = await supabase
    .from('animals')
    .select('*');

  if (error) {
    console.error('Error fetching animals:', error);
  } else {
    setAnimals(data ?? []);
  }
};

  useEffect(() => {
    // Restore the session on page load so a refresh doesn't sign the user out.
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);

      if (data.session?.user) {
        fetchAnimals()
      } else {
        setAnimals([])
      }

    });

    // Keep `user` in sync when sign-in / sign-out happens anywhere in the app.
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  //CRUD functions
  const handleSubmit = async (e: React.FormEvent) => { //add animal
    e.preventDefault()
    if (!name.trim() || !species.trim) return;

    const { data, error } = await supabase
      .from('animals')
      .insert({ 
        name: name.trim(),
        personality: personality?.trim(),
        species: species.trim(),
        age: Number(age),
        enclosure: Number(enclosure),
       })
      .select()

    if (error) {
      console.error('Error adding animal:', error)
    } else {
      setAnimals([...animals, data[0]])
      setName('')
      setPersonality('')
      setSpecies('')
      setAge('')
      setEnclosure('')
    }
  }

  const updateAnimal = async (e: React.FormEvent, id: number) => { //update animal
    e.preventDefault()
    if (!name.trim() || !species.trim) return;

    const { data, error } = await supabase
      .from('animals')
      .update({ 
        name: name.trim(),
        personality: personality?.trim(),
        species: species.trim(),
        age: Number(age),
        enclosure: Number(enclosure),
       })
      .eq('id', id)
      .select()

    if (error) {
      console.error('Error updating animal:', error)
    } else {
      setAnimals(
        animals.map((animal) =>
          animal.id === id ? data[0] : animal
        )
      );
      setName('')
      setPersonality('')
      setSpecies('')
      setAge('')
      setEnclosure('')
    }
  }

  const deleteAnimal = async (id: number) => { //delete animal
    const { error } = await supabase
      .from('animals')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting animal:', error)
    } else {
      setAnimals(animals.filter(animal => animal.id !== id))
    }
  }

  return (
    <>
      <NavBar view={view} setView={setView} user={user} />
      <main>
        {view === 'home' && <HomeView />}
        {view === 'list' && <ProductListView user={user} />}
        {view === 'signin' && <SignInView setView={setView} />}
        {view === 'signup' && <SignUpView setView={setView} />}
      </main>
    </>
  );
}
