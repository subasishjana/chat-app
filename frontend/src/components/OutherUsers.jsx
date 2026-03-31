import React from 'react'
import OutherUser from './OutherUser'
import useGetOtherUsers from '../hooks/useGetOtherUsers'
import { useSelector } from 'react-redux';

const OutherUsers = () => {
  //my custom hooks
    useGetOtherUsers();
    const {otherUsers} = useSelector(store=>store.user)
    if(!otherUsers) return 
  return (
    <div className='overflow-auto flex-1'>
      {
        otherUsers?.map((user)=>{
          return(
             <OutherUser key={user._id} user = {user}/>
          )
        })
      } 
    </div>
  )
}

export default OutherUsers