import axios from 'axios';
import React, { useEffect, useState } from 'react'
import SideBar from './SideBar';

function Profile() {

    const [profile, setProfile] = useState(null);
    const [following, setFollowing] = useState([]);
    const [followers,setFollowers] = useState([]);
    const [flag,setFlag] = useState(true);

    useEffect(() =>{
        axios.get('http://localhost:3001/profile')
        .then(data => setProfile(data.data))
        .catch(err => console.log(err)
        )

        axios.get('http://localhost:3001/following')
        .then(data => setFollowing(data.data))
        .catch(err => console.log(err))

        axios.get('http://localhost:3001/followers')
        .then(data => setFollowers(data.data))
        .catch(err => console.log(err))

    },[flag])

    function HandleOnChange(e){
        setProfile(prev => ({
            ...prev,
            [e.target.name] : e.target.value
        }))
    }

    const HandleUpdate = async () =>{
        axios.put('http://localhost:3001/profile',profile)
        .then(() => alert('Profile Updated'))
        .catch(err => console.log(err))
    }

    const HandleUnfollow = async (id) => {
        axios.delete(`http://localhost:3001/following/${id}`)
        .then(()=> alert('Removed!!'))
        .catch(err => console.log(err))

        setFlag(!flag);
    }

    const HandleRemove = async (id) => {
        axios.delete(`http://localhost:3001/followers/${id}`)
        .then(()=> alert('Unfollowed!!'))
        .catch(err => console.log(err))

        setFlag(!flag);
    }

  return (
    <div className='d-flex vh-100'>
        <div className='w-20'><SideBar/></div>
        
        <div className='w-75'>
                {
                    profile ? (
                        <>
                            <div className='p-2'>
                                <div className='d-flex align-items-center'>
                                    <div>
                                        <img className='PrfilePic rounded-circle m-5' src={profile.profilePic} alt="Profile Photo" />
                                    </div>
                                    <div className='w-20 m-2 p-2'>
                                        <b>{profile.username}</b>
                                        <p>{profile.caption}</p>
                                    </div>
                                    <div className='w-20 m-2 p-2'>
                                        <p>Following : {profile.following}</p>
                                        <p>Followers :{profile.followerCount}</p>
                                    </div>
                                    <div className='w-20 m-2 p-2 '>
                                        <b>Edit</b>
                                        <input type="text" value={profile.username} name="username" className='form-control my-2' onChange={HandleOnChange} />
                                        <input type="text" value={profile.caption} name='caption' className='form-control my-2' onChange={HandleOnChange}/>
                                        <button className='btn btn-info' onClick={HandleUpdate}>Update</button>
                                    </div>
                                </div>
                            </div> 
                            <div className='d-flex p-3'>
                                <div className='w-50 bg-info p-2'>
                                    <b>Following</b>
                                    {
                                        following.length > 0 ? (    
                                            following.map((fol) => (
                                                    <div key={fol.id} className='mt-3 d-flex'>
                                                        <p>{fol.username}</p>
                                                        <button onClick={()=>HandleUnfollow(fol.id)} className='btn btn-secondary ms-auto'>UnFollow</button>
                                                    </div>
                                            ))
                                        ) : (
                                            <div></div>
                                        )
                                   }
                                </div>
                                <div className='w-50 bg-primary p-2'>
                                    <b>Followers</b>
                                    {
                                        followers.length > 0 ? (    
                                            followers.map((fol) => (
                                                    <div key={fol.id} className='mt-3 d-flex'>
                                                        <p>{fol.username}</p>
                                                        <button onClick={()=>HandleRemove(fol.id)} className='btn btn-secondary ms-auto'>Remove</button>
                                                    </div>
                                            ))
                                        ) : (
                                            <div></div>
                                        )
                                   }
                                
                                </div>

                            </div>                
                        </>
                    

                    ) : (
                        <div>Loading Profile....</div>
                    )
                }
        </div>
    </div>
  )
}

export default Profile
