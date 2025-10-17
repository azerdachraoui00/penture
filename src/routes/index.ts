import {lazy } from 'react';


const dashborad = lazy(() => import('../pages/Dashboard/ECommerce'));

const UserAdd  =  lazy(()=>  import('../pages/user/ajouter')) ; 
const listUser  =  lazy(()=>  import('../pages/user/listUser'))
const Restaurer  =  lazy(()=>  import('../pages/user/restaurer'))
const Chart = lazy(() => import('../pages/Chart'));
const FormElements = lazy(() => import('../pages/Form/FormElements'));
const FormLayout = lazy(() => import('../pages/Form/FormLayout'));
const Profile = lazy(() => import('../pages/Profile'));
const Settings = lazy(() => import('../pages/Settings'));
const Tables = lazy(() => import('../pages/Tables'));
const Alerts = lazy(() => import('../pages/UiElements/Alerts'));
const Buttons = lazy(() => import('../pages/UiElements/Buttons'));
const stuff2 =  lazy(() => import ('../pages/stuff2'))
const allcoach =  lazy(() => import ('../pages/allcoach'))
const corp = lazy(() => import ('../pages/imgcrop/component/index')) 
const Adherent = lazy(() => import ('../pages/user/listUser')) 
const reclamations = lazy(() => import ('../pages/reclamations'))
const profilreclamations = lazy(() => import ('../pages/profileclamations'))
const equipement = lazy(() => import ('../pages/equipement'))
const evenement = lazy(() => import ('../pages/evenement'))
const profileresponsable = lazy(() => import ('../componentmofid/profileres'))
const liststuff = lazy(() => import ('../componentmofid/liststuf'))
const list = lazy(() => import ('../componentmofid/list'))
const graphiques = lazy(() => import ('../componentmofid/MachineHistoryPage'))
const historique = lazy(() => import ('../componentmofid/Historique1'))






const coreRoutes = [

      { path  : '/detailsmachine/:id' ,
    title : 'detailsMachine' , 
    component : graphiques} , 
          { path  : '/historique' ,
    title : 'historique' , 
    component : historique} , 
  {
    path  : '/list' ,
    title : 'list' , 
    component : list
  },
  {
    path  : '/list_stuff' ,
    title : 'liststuff' , 
    component : liststuff
  },
  {
    path  : '/Profile_responsable' ,
    title : 'Prodile_responsable' , 
    component : profileresponsable
  },

  {
    path  : '/evenement' ,
    title : 'evenement' , 
    component : evenement
  },
  {
    path  : '/equipement' ,
    title : 'equipement' , 
    component : equipement
  },
  {
    path  : '/dashboard' ,
    title : '/Tableau de bord' , 
    component : dashborad
  },
  {
    path  : '/profilereclamations' ,
    title : 'profilereclamations' , 
    component : profilreclamations
  },
  {
    path  : '/reclamations' ,
    title : 'reclamations' , 
    component : reclamations
  },

  {
    path  : '/Alladherent' ,
    title : 'adherent' , 
    component : Adherent
  },
  {
    path  : '/corp' ,
    title : 'corp' , 
    component : corp
  },
  {
    path  : '/allcoach' ,
    title : 'allcoach' , 
    component : allcoach
  },
  {
    path  : '/stuff2' ,
    title : 'stuff2' , 
    component : stuff2
  },
  {
    path  : '/stuff2' ,
    title : 'stuff2' , 
    component : stuff2
  } , 
  {
    path: '/user/ajouter',
    title: 'Ajouter_user',
    component: UserAdd,
  },
{
  path: '/user/restaurer',
  title: 'restaurer',
  component: Restaurer,
} , 
  {
path : '/user/listUser' , 
title : 'listUser' , 
component: listUser,
  } , 
  {
    path: '/profile',
    title: 'Profile',
    component: Profile,
  },
  {
    path: '/forms/form-elements',
    title: 'Forms Elements',
    component: FormElements,
  },
  {
    path: '/forms/form-layout',
    title: 'Form Layouts',
    component: FormLayout,
  },
  {
    path: '/tables',
    title: 'Tables',
    component: Tables,
  },
  {
    path: '/settings',
    title: 'Settings',
    component: Settings,
  },
  {
    path: '/chart',
    title: 'Chart',
    component: Chart,
  },
  {
    path: '/ui/alerts',
    title: 'Alerts',
    component: Alerts,
  },
  {
    path: '/ui/buttons',
    title: 'Buttons',
    component: Buttons,
  },
];

const routes = [...coreRoutes];
export default routes;
