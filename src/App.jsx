import { Copy, Languages, LoaderCircle, Github } from 'lucide-react'
import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import axios from "axios"
const API_KEY = "AIzaSyA7pxfEwX1sIAmDr1QKAeQ2hjOBApY0rNI"

const App = () => {
  const [form, setForm] = useState({
    text: '',
    lang: ''
  })
  const [result, setResult] = useState("Your translated result goes here...")
  const [loading, setLoading] = useState(false)
  
  const translateNow = async (e)=>{
    e.preventDefault()
    if(form.lang === "" || form.lang === "Choose language")
    {
      toast.error('Please choose a language')
      return
    }
    
    try {
      setLoading(true)
      const payload = {
        contents: [{
          parts: [{
            text: `Translate into ${form.lang} (Translation as it is no any other data like hint description or any symbol) - ${form.text}`
          }]
        }]
      }

      const options = {
        headers: {
          'X-goog-api-key': API_KEY
        }
      }
      const {data} = await axios.post("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", payload, options)
      const answer = data.candidates[0].content.parts[0].text
      setResult(answer)
    }
    catch(err)
    {
      toast.error(err.message)
    }
    finally {
      setLoading(false)
    }
  }

  const copy = ()=>{
    navigator.clipboard.writeText(result)
    toast.success("Content copied!")
  }

  const handleChange = (e)=>{
    const input = e.target
    const name = input.name
    const value = input.value
    setForm({
      ...form,
      [name]: value
    })
  }

  return (
    <div className='bg-slate-900 min-h-screen py-8 px-4 sm:px-6 lg:px-12'>
      {/* GitHub Profile Link */}
      <div className='flex justify-center mb-6'>
        <a 
          href="https://github.com/sharmasatyam121104-devloper" 
          target="_blank" 
          rel="noopener noreferrer"
          className='flex items-center gap-2 text-white bg-black px-4 py-2 rounded-lg hover:bg-gray-800 transition'
        >
          <Github size={18} /> My GitHub
        </a>
      </div>

      <div className='flex flex-col md:flex-row gap-6 md:gap-12 mx-auto max-w-6xl'>
        {/* Translator Form */}
        <div className='flex-1 p-6 bg-slate-800 border border-slate-700 rounded-xl'>
          <h1 className='text-3xl sm:text-4xl font-bold text-amber-500 mb-6 text-center md:text-left'>Translator</h1>
          <form className='space-y-6' onSubmit={translateNow}>
            <textarea 
              name="text" 
              placeholder="Your content goes here..." 
              onChange={handleChange} 
              required 
              className='p-3 text-white bg-slate-900 w-full rounded-xl focus:outline-none focus:border-2 focus:border-amber-500 placeholder-amber-50 resize-none' 
              rows={5}
            />
            <select 
              name="lang" 
              onChange={handleChange} 
              required 
              className='p-3 text-white bg-slate-900 w-full rounded-xl focus:outline-none focus:border-2 focus:border-amber-500 placeholder-amber-50'
            >
              <option>Choose language</option>
              <option value="hindi">Hindi</option>
              <option value="spanish">Spanish</option>
              <option value="french">French</option>
              <option value="english">English</option>
              <option value="bhojpuri">Bhojpuri</option>
              <option value="maithili">Maithili</option>
            </select>

            {loading ? 
              <button disabled className='w-full flex items-center justify-center gap-2 bg-gray-400 rounded-lg text-white py-3 font-medium'>
                <LoaderCircle className='animate-spin' /> Loading...
              </button>
              :
              <button className='w-full flex items-center justify-center gap-2 bg-amber-500 rounded-lg text-white py-3 font-medium hover:bg-amber-600 transition'>
                <Languages /> Translate
              </button>
            }
          </form>
        </div>

        {/* Result Box */}
        <div className='flex-1 relative p-6 bg-slate-800 border border-slate-700 rounded-xl min-h-[250px]'>
          <p className='text-white whitespace-pre-wrap'>{result}</p>
          <Copy 
            className='absolute top-4 right-4 text-white hover:scale-110 transition cursor-pointer' 
            size={20} 
            onClick={copy} 
          />
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  )
}

export default App
