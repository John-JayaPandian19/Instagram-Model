import React from 'react'
import { useNavigate } from 'react-router-dom'

function SideBar() {

  const navigate = useNavigate();

  return (

    <div className='m-3 sizee'>
        <div className='d-flex flex-column gap-4 position-fixed'>
            <img src="\assets\insta-text.jpeg" className='instaText' alt="Insta Text" />
            <div onClick={()=> navigate('/')}><b><i className="bi bi-house-door"></i>Home</b></div>
            <div><i className="bi bi-search"></i>Search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-play-btn"></i>Reels</div>
            <div><i className="bi bi-send"></i>Message</div>
            <div><i className="bi bi-heart"></i>Notification</div>
            <div><i className="bi bi-plus-square"></i>Create</div>
            <div onClick={()=> navigate('/profile')}>
                <img src="public\assets\MyProfilePic.jpg" alt="SideBarPP" className="sideBarPP rounded-circle"/>Profile
            </div>
        </div>
        
        <div className='position-fixed bottom-0 d-flex flex-column gap-4 mb-3'>
            <div><i className="bi bi-list"></i>More</div>
            <div><i className="bi bi-threads"></i>Threads</div>
        </div>

    </div>

    
  )
}

export default SideBar