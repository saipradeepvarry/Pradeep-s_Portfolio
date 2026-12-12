import { calculateAge } from '../utils/dateUtils';
import { useCurrentDate } from '../hooks/useCurrentDate';

/**
 * Displays a dynamically calculated age from a date of birth,
 * automatically refreshing across local midnight / birthdays.
 */
const DynamicAge = ({ dateOfBirth, suffix = '' }) => {
  const currentDate = useCurrentDate();
  const age = calculateAge(dateOfBirth, currentDate);

  return (
    <span aria-label={`Age ${age}${suffix}`}>
      {age}
      {suffix}
    </span>
  );
};

export default DynamicAge;
