import axios from 'axios';
import React, { useState, useEffect } from 'react'

function Suggestions() {

  const [profile, setProfile] = useState(null);
  const [suggested, setSuggested] = useState([]);

  useEffect(()=>{

    fetch("http://localhost:3001/profile").
    then(data => data.json()).
    then(data => setProfile(data)).
    catch(err => console.log(err)
    )
    
    fetch("http://localhost:3001/suggestion").
    then(data => data.json()).
    then(data => setSuggested(data)).
    catch(err => console.log(err)
    )

  },[])

    const HandleFollow = async (id,name) =>{
        axios.post('http://localhost:3001/following',{"id" : id, "username" : name})
        .then(()=> {alert('Followed')})
        .catch(err => console.log(err))
    }

  return (

    <div>
        <div className='SuggestionBox w-75 m-4 d-flex justify-content-center p-2'>
        {profile ? 
          <div className='d-flex align-items-center w-100'>
            <img className="dp rounded-circle" src={profile.profilePic} alt="Profile Photo" />
            <b className="mb-0 ms-2">{profile.username}</b>
            <small className='text-primary ms-auto'>switch</small>
          </div>
        :
          <p>Loading</p>
        }
      </div>

      <div className='SuggestionBox w-75 m-4 d-flex justify-content-center p-2 mb-0'>
        <p>Suggested for you</p>
        <b className='ms-auto'>See All</b>
      </div>

      <div className='SuggestionBox w-75 m-4 mt-0'>
        
        {
            suggested.length > 0 ?
              suggested.map((indsug)=> (
                <div className='SugList d-flex' key={indsug.id}>
                  <img className='dp rounded-circle' src={indsug.profilePic} alt="ProfilePic" />
                  <b>{indsug.username}</b>
                  <small onClick={()=>HandleFollow(indsug.id,indsug.username)} className='ms-auto text-primary'>Follow</small>
                </div>
              ))
            :
            <p>Loading...</p>
        }
      </div>
    
    </div>


    
  )
}

export default Suggestions
