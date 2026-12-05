'use client'
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"


const NewUserPage = () => {
    const handleNewUser = async (event) => {
        event.preventDefault();
        const fromData = new FormData(event.target);
        const newUser = Object.fromEntries(fromData.entries());
        // Do something with the new user data, e.g., send it to a server
        const res = await fetch(`http://localhost:5001/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser),
        });
        if (!res.ok) {
            console.error('Failed to create user', await res.text());
        } else {
            console.log('User created successfully');
        }
    };
    return (
      <form onSubmit={handleNewUser}>
        <FieldGroup className="max-w-sm" orientation="vertical">
      <Field>
        <FieldLabel htmlFor="fieldgroup-name">Name</FieldLabel>
        <Input id="fieldgroup-name" name="name" placeholder="Jordan Lee" />
      </Field>
      <Field>
        <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
        <Input
          id="fieldgroup-email"
          name="email"
          type="email"
          placeholder="name@example.com"
        />
        <FieldDescription>
          We&apos;ll send updates to this address.
        </FieldDescription>
      </Field>
      <Field orientation="horizontal">
        <Button type="reset" variant="outline">
          Reset
        </Button>
        <Button type="submit">Add User</Button>
      </Field>
        </FieldGroup>
      </form>
    );
};

export default NewUserPage;