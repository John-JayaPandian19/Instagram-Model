import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

function Story() {

    const [stories,setStories] = useState([]);
    const navigate = useNavigate();
    let tot = 1;

    useEffect(() => {

        fetch('http://localhost:3002/story').
        then(data => data.json()).
        then(data => setStories(data)).
        catch(err => console.log(err))

    },[]);

  return (
    <div className='d-flex'>
        <div className='d-none'>
            {tot = stories.length}
        </div>
        {
            stories.length > 0 ? (
                stories.map((story) => (
                    <div key={story.id} className='mx-2 my-3'>
                        <Link to={`http://localhost:5173/story/${story.id}/${tot}`} className='link'>
                            <div className='gradient-border'>
                                <div className='whitespace'>
                                    <img src={story.user.profilePic} alt="dp" className='storyDp rounded-circle'/>
                                </div>
                            </div>
                            <div className='text-truncate'>{story.user.username}</div>
                        </Link>
                    </div>
                ))
            ) : (
                <p> Loading.... </p>
            )
        }
    </div>
  )
}

export default Story
