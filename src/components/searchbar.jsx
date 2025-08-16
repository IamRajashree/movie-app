import React from 'react'

function Searchbar({ searchTerm, setSearchTerm , onSearch}) {
    
    const handlechange = (e) => {
        setSearchTerm(e.target.value);
    }
    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(searchTerm);
    }
  return (
      <>
          <div className='relative flex gap-2 w-60 lg:w-80'>
               <div className='searchbar lg:w-60 '>
              <input type='text'
                  placeholder='Search movies ...'
                      className='w-full py-2 rounded-lg border border-gray-300 focus:border-blue-500 mx-3 px-2 focus:outline-none focus:ring-offset-2 focus:ring-blue-500 text-white'
                      value={searchTerm}
                      onChange={handlechange}
                  alt='image'/>
          </div>
          <button className='button1 mx-2 w-22 h-8 active:border-blue-200 rounded-sm p-1'onClick={handleSearch}>Search</button>
          </div>
       
      </>
  )
}

export default Searchbar