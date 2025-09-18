import React from 'react'
import Posts from './posts'
import Story from './story'

function Feed() {
    return (
        <div>
        <div className='story'>
            <Story/>
        </div>
        <div>
            <Posts/>
        </div>
        </div>
    )
}

export default Feed
