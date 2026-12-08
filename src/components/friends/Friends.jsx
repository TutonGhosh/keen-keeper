import FriendsData from "@/../public/FriendsData.json"
import FriendCard from "./FriendCard";

const Friends = () => {
    console.log(FriendsData);
    return (
        <div className="my-10">
            <h1 className="text-2xl font-bold">Friends</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 my-5">
                {
                    FriendsData.map((friend) => <FriendCard key={friend.id} friend={friend}></FriendCard>)
                }
            </div>
        </div>
    );
};

export default Friends;