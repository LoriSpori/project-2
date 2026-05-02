export default function HomeView() {
  return (
    <div>
      {/* TODO: Replace with your own landing-page copy. Tell a first-time
          visitor what this app does and why they'd use it. */}
      <h1>Welcome to Create Your Zoo!</h1>
      <p style={{fontSize: '50px',
        textAlign: 'center',
        margin: '30px'}}>
        🌿🌳🎟️🦓🦚🐯🐬🦏🎟️🌳🌿
      </p>
      <p style={{fontSize: '20px', 
        border: '2px solid gray', 
        borderRadius: '8px',
        padding: '1.25rem',
        background: '#f5f8ec'}}>
        This is an app where you can create your own custom zoo. If you want to keep track of
        your animals in a real-life zoo, or make a zoo just for fun, this is the app for you!
      </p>
      <p style={{fontSize: '23px',
        color: 'rgba(36, 49, 26, 0.73)',
        textAlign: 'center',
        margin: '30px'}}>
        SIGN UP or SIGN IN to...
      </p>
      <div className="container">
        <div className="cardSmall"><p><strong>ADD</strong> as many animals to your zoo as you'd like</p></div>
        <div className="cardSmall"><p><strong>EDIT</strong> animals when you need to adjust their information</p></div>
        <div className="cardSmall"><p><strong>DELETE</strong> animals when they are no longer at the zoo</p></div>
      </div>
      <p style={{fontSize: '50px',
        textAlign: 'center',
        margin: '30px'}}>
        🌿🌳🎟️🐒🐼🦁🐘🦒🎟️🌳🌿
      </p>
    </div>
  );
}
