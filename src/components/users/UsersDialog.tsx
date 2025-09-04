import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import type { UsersType } from './type';
import { useActionState } from 'react';
import { useState } from 'react';
import type { ActionState } from '../../interfaces';
import type { UsersFormValues } from '../../models';
import { createInitialState } from '../../helpers';

export type UsersActionState = ActionState<UsersFormValues>;

interface Props {
  open: boolean;
  users?: UsersType | null;
  onClose: () => void;
  handleCreateEdit: (
    _: UsersActionState | undefined,
    formData: FormData
  ) => Promise<UsersActionState | undefined>;
}
export const UsersDialog = ({ onClose, open, users, handleCreateEdit }: Props) => {
  const initialState = createInitialState<UsersFormValues>();

  const [state, submitAction, isPending] = useActionState(
    handleCreateEdit,
    initialState
  );
    const [showPassword, setShowPassword] = useState(false);
    const togglePassword = () => {
        setShowPassword(prev => !prev);
      };
    const [showPassword2, setShowPassword2] = useState(false);
    const togglePassword2 = () => {
        setShowPassword2(prev => !prev);
      };

  return (
    <Dialog open={open} onClose={onClose} maxWidth={'sm'} fullWidth>
      <DialogTitle>{users ? 'Editar Usuario' : 'Nuevo Usuario'}</DialogTitle>
      <Box key={users?.id ?? 'new'} component={'form'} action={submitAction}>
        <DialogContent>
          <TextField
            name="username"
            autoFocus
            margin="dense"
            label="Nombre de usuario"
            fullWidth
            required
            variant="outlined"
            disabled={isPending}
            defaultValue={state?.formData?.username || users?.username || ''}
            error={!!state?.errors?.username}
            helperText={state?.errors?.username}
            sx={{ mb: 2 }}
          />
          <div  style={{ position: 'relative' }}>
          <TextField
              name="password"
              margin="normal"
              required
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              disabled={isPending}
              defaultValue={state?.formData?.password}
              error={!!state?.errors?.password}
              helperText={state?.errors?.password}
            />
              <button
                onClick={togglePassword}
                type="button"
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                tabIndex={-1}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
          <div  style={{ position: 'relative' }}>
              <TextField
                name="confirmPassword"
                margin="normal"
                required
                fullWidth
                label="Repetir password"
                type={showPassword2 ? 'text' : 'password'}
                disabled={isPending}
                defaultValue={state?.formData?.confirmPassword}
                error={!!state?.errors?.confirmPassword}
                helperText={state?.errors?.confirmPassword}
              />
                <button
                  onClick={togglePassword2}
                  type="button"
                  style={{
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  tabIndex={-1}
                  aria-label={showPassword2 ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword2 ? <VisibilityOff /> : <Visibility />}
                </button>
              </div>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
            startIcon={isPending ? <CircularProgress /> : null}
          >
            {users ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
