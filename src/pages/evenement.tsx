import { useState } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Active from '../componentmofid/evenementAc'; // Corrected import path and component name
import { UserDataContext } from '../App';
import { useContext } from 'react';
const Settings = () => {
  const userData = useContext(UserDataContext);
  console.log(userData?.isAdmin)
    return (
        <>
            <div className="mx-auto max-w-270">
            <Breadcrumb pageName="Evenements" />
            </div>
            { userData?.isBlocked ===false  ? (
                                  <div>
                                  <h3 >vous n'êtes pas autorisé à accéder à cette ressource</h3>
                                  </div>
                ) : (
                  <Active /> 

                )}
        </>
    );
};

export default Settings;
