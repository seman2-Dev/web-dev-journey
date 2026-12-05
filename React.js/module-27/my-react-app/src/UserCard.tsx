interface UserCardProps {
  email: string;
  isLogin?: boolean;
}

export default function userCard({ email, isLogin }: UserCardProps) {
  return (
    <>
    <div className="user">
      <h3>User: {email}</h3>
    </div>
    </>
  )
}