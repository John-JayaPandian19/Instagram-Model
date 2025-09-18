import React , { useEffect, useState } from 'react'

function Posts() {

    const [posts, setPosts] = useState([]);

    useEffect(()=>{
        
        fetch("http://localhost:3001/posts").
        then((data)=> data.json()).
        then((data) => setPosts(data)).
        catch((err) => console.log(err)
        );

    },[]);


  return (
    <div className='d-flex justify-content-center'>
        {
            posts.length > 0 ? 
            <div> 
                {
                    posts.map((post)=>(
                        <div className="my-3" key={post.id}>
                            <div className='d-flex'>
                                <img className="dp rounded-circle" src={post.user.profilePic} alt="Profile Photo" />
                                <b>{post.user.username}</b>
                            </div>
                            <img className='postImg my-2' src={post.image} alt="post Image" />
                            <div>
                                <i className="bi bi-heart"></i>
                                <i className="bi bi-chat"></i>
                                <i className="bi bi-send"></i>
                                <i className="bi bi-bookmark"></i>
                            </div>
                            <div>
                                {post.likes} Likes
                            </div>
                            <div>
                                <b>{post.user.username}</b> {post.caption}
                            </div>
                            <div>Add a Comment...</div>
                            <hr />
                        </div>
                    ))
                }
            </div> 
            :
            <div>Loading...</div>
        }
    </div>
  )
}

export default Posts
