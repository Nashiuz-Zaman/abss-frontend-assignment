import { Container } from '@mui/material';
import { LoginForm } from '../../../features/auth/login-form/ui/LoginForm';

export const LoginPage = () => {
  return (
    <Container maxWidth="sm" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <LoginForm />
    </Container>
  );
};
