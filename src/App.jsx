import { useState } from 'react'
import './styles/App.css';
import GeneralInfo from './components/GeneralInfo'
import Education from "./components/Education";
import Experience from "./components/Experience";

export default function App() {
  return (
    <main>
      <h1>CV Application Builder</h1>
      <GeneralInfo />
      <Education />
      <Experience />
    </main>
  );
}