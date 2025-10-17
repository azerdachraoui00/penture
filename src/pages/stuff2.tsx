import Breadcrumb from '../components/Breadcrumb';
import Responsable from '../componentmofid/reponsable'; // Corrected import path and component name
const Settings = () => {
    return (
        <>
            <div className="mx-auto max-w-270">
                <Breadcrumb pageName="Settings" />
                  <Responsable /> 
            </div>
        </>
    );
};

export default Settings;
