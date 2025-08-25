import React from 'react'
import { useEffect, useState } from 'react'

const BASE_URL = 'https://gutendex.com';
const API_OPTIONS = {
  method: 'GET',
  header: {
    accept: 'application/json',
  }
}

const App = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [bookList, setBookList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchBook = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try{
      const endpoint = `${BASE_URL}/books`;
      const response = await fetch(endpoint, API_OPTIONS);
      
      if(!response.ok){
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();

      if(data.response === 'false'){
        setErrorMessage(data.error || 'Failed to fetch the data');
        setBookList([]);
        return;
      }
      console.log(data);
      setBookList(data.results || []);


    }catch(error){
      console.error(`Error fetching data: ${error}`)
      setErrorMessage('Error fetching data');
    } finally{
      setIsLoading(false);
    }
  }
  
  useEffect(() =>{
    fetchBook();
  }, []);

    if(isLoading){
    return <div>Loading...</div>;
  }

  if(errorMessage){
    return <div>Error fetching the data, please try again later</div>;
  }

  return (

      <ul>
        {bookList.map((books) =>{
          return <li key={books.id}>{books.title} </li>
        })}
      </ul>
  )
}

export default App
