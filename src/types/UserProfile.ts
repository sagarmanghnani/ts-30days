interface Location {
  country: string;
  city: string;
  postal_code: number;
}

interface User {
  username: string;
  password: string;
  userid: string;
}

export interface UserProfile {
  id: number;
  first_name: string;
  last_name: string;
  avatar: string;
  date_of_birth: string;
  age: number;
  gender: string;
  email: string;
  Phone: string;
  location: Location;
  user: User;
}