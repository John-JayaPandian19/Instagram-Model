import Posts from './Posts'
import Story from './Story'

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
