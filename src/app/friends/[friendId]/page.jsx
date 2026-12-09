import FriendsData from "@/../public/FriendsData.json"
import FriendDetails from "@/components/friends/FriendDetails";

const FriendDetailsPage = async({params}) => {
    const {friendId} = await params;
    console.log(friendId);
    const friendDetails = FriendsData.find((friend) => friend.id === Number(friendId));
    console.log(friendDetails);
    return (
        <div>
            <FriendDetails friendDetails={friendDetails}></FriendDetails>
        </div>
    );
};

export default FriendDetailsPage;