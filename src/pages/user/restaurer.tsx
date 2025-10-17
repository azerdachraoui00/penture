import Breadcrumb from '../../components/Breadcrumb';
import TableOne from '../../componentmofid/resautre';


const Tables = () => {
  return (
    <>
      <Breadcrumb pageName="Restaurer" />

      <div className="flex flex-col gap-10">
        <TableOne />
      </div>
    </>
  );
};

export default Tables;
