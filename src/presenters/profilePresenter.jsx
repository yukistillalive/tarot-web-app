import { observer } from "mobx-react-lite";
import { ProfileView } from "/src/views/profileView.jsx";
import { logout, updateAvatar } from "/src/services/AuthService.js";




const Profile = observer(// observer needed for the presenter to update (its view) when relevant parts of the model change
     
    function Profile(props){

        return(
        <>
        <ProfileView 
                displayName={props.model.currentUser?.displayName || "Anonymous"}
                email={props.model.currentUser?.email || ""}
                photoURL={props.model.photoURL || ""}
                onLogout={handleLogoutACB}
                onAvatarChange={handleAvatarChangeACB}
        />
        </>
        );

        function handleLogoutACB() {
            logout().catch(function logoutErrorACB(err) { console.error("Failed to log out:", err); });
        }

        function handleAvatarChangeACB(file) {
            if (!props.model.currentUser) return;
            updateAvatar(props.model.currentUser, file)
                .then(function avatarUploadedACB(photoURL) { props.model.setPhotoURL(photoURL); })
                .catch(function avatarErrorACB(err) { console.error("Failed to upload avatar:", err); });
        }





                             
    }  
         
       
);


export { Profile };