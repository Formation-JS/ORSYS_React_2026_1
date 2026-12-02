import { useDispatch, useSelector } from 'react-redux';
import { ageRequest } from '../../store/age/age.action';
import type { AppStoreDispatch, AppStoreState } from '../../store/store';

export default function AgeTester() {

  const dispatch = useDispatch<AppStoreDispatch>();
  const { data, isLoading } = useSelector((state: AppStoreState) => state.age)

  const handleSearchAge = () => {
    dispatch(ageRequest('Raphaël'));
  };

  return (
    <div>
      <button onClick={handleSearchAge}>Rechercher</button>

      {isLoading ? (
        <p>Chargement en cours...</p>  
      ) : (
        <p>Resultat : {data?.age ?? 'N/A'}</p>
      )}
    </div>
  )
}
