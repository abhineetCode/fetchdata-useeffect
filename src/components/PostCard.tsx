import React from 'react';
import {Posts} from '../api';

const PostCard = ({ title, body }: Posts) => {
    
    return (
        <div className='card'>
            <div className="card-content">
                <h2 className="card-title">{title}</h2>
                <p className='card-description'>{body}</p>
            </div>
            <a href="#" className="card-button">Read More</a>
        </div>
    );
};

export default PostCard;