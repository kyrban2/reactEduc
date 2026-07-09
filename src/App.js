import React from 'react'
import Header from './components/header'
import Main from './components/main'
import Said from './components/sidebar'
import './App.css'
import './reset.css'

function App() {
	return (
		<div className='App-wrapper'>
			<Header />
			<Main />
			<Said />
		</div>
	)
}

export default App
