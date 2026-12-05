'use client';

import Link from 'next/link';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


const UserCard = ({user}) => {

  const { _id } = user;
  const handleDeleteUser = async () => {
    console.log(`Deleting user with ID: ${_id}`);
  }
    return (
            <Card className="relative mx-auto w-full max-w-sm pt-0">
 
      <CardHeader>
        <CardAction>
            <h2>No Action</h2>
        </CardAction>
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>
          Email: {user.email}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Link href={`/users/${user._id}`} passHref>
          <Button variant="outline">View User</Button>
        </Link>
        <Button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mx-4">Update</Button>
        <Button onClick={handleDeleteUser} variant="destructive" >Delete</Button>
      </CardFooter>
    </Card>
    );
};

export default UserCard;