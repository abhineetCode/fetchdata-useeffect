import React, { use } from 'react';
import {useEffect, useState} from 'react';
import {getPosts, Posts} from './api';
import './App.css';
import PostCard from './components/PostCard';

function App() {
  const [data, setData] = React.useState([] as Posts[]);

  useEffect(()=>{
    getPosts().then((posts) => setData(posts));

  }, []);

  return (
    <div className="App">
      {data ? data.map((post) => 
          <PostCard title={post.title} body={post.body} userId={post.userId} id={post.id} />
      ) : <p>No Data</p>}
    </div>
  );

}

export default App;
