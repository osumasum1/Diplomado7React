import { Box } from '@mui/material';
import { UsersDialog } from '../../components/users/UsersDialog';
import { UsersFilter } from '../../components/users/UsersFilter';
import { UsersHeader } from '../../components/users/UsersHeader';
import { UsersTabla } from '../../components/users/UsersTabla';
import type { UsersActionState } from '../../components/users/UsersDialog'; 
import { useEffect, useState } from 'react';
import type { UsersFilterDoneType, UsersType } from '../../components/users/type';
import type { GridPaginationModel, GridSortModel } from '@mui/x-data-grid';
import { useAlert, useAxios } from '../../hooks';
import { errorHelper, hanleZodError } from '../../helpers';
import { schemaUsers, type UsersFormValues } from '../../models';

export const UsersPage = () => {
    const { showAlert } = useAlert();
      const axios = useAxios();
    
      const [filterStatus, setFilterStatus] = useState<UsersFilterDoneType>('all');
      const [search, setSearch] = useState('');
      const [users, setUsers] = useState<UsersType[]>([]);
      const [total, setTotal] = useState(0);
      const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
        page: 1,
        pageSize: 10,
      });
      const [sortModel, setSortModel] = useState<GridSortModel>([]);
      const [openDialog, setOpenDialog] = useState(false);
      const [user, setUser] = useState<UsersType | null>(null);
    
      useEffect(() => {
        listUsersApi();
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [search, filterStatus, paginationModel, sortModel]);
    
      const listUsersApi = async () => {
        try {
          const orderBy = sortModel[0]?.field;
          const orderDir = sortModel[0]?.sort;
          const response = await axios.get('/users', {
            params: {
              page: paginationModel.page + 1,
              limit: paginationModel.pageSize,
              orderBy,
              orderDir,
              search,
              status: filterStatus === 'all' ? undefined : filterStatus,
            },
          });
          setUsers(response.data.data);
          setTotal(response.data.total);
        } catch (error) {
          showAlert(errorHelper(error), 'error');
        }
      };
    
      const handleOpenCreateDialog = () => {
        setOpenDialog(true);
        setUser(null);
      };
    
      const handleCloseDialog = () => {
        setOpenDialog(false);
        setUser(null);
      };
    
      const handleOpenEditDialog = (user: UsersType) => {
        console.log(user);
        setOpenDialog(true);
        setUser(user);
      };
    
      const handleCreateEdit = async (
        _: UsersActionState | undefined,
        formdata: FormData
      ) => {
        const rawData = {
          username: formdata.get('username') as string,
          password: formdata.get('password') as string,
          confirmPassword: formdata.get('confirmPassword') as string,
          status: 'active' as string,
        };
    
        try {
          schemaUsers.parse(rawData);
          if (user?.id) {
            await axios.put(`/users/${user.id}`, rawData);
            showAlert('Usuario editado', 'success');
          } else {
            await axios.post('/users', rawData);
            showAlert('Usuario creado', 'success');
          }
          listUsersApi();
          handleCloseDialog();
          return;
        } catch (error) {
          const err = hanleZodError<UsersFormValues>(error, rawData);
          showAlert(err.message, 'error');
          return err;
        }
      };
    
      const handleDelete = async (id: number) => {
        try {
          const confirmed = window.confirm('¿Estas seguro de eliminar?');
          if (!confirmed) return;
    
          await axios.delete(`/users/${id}`);
          showAlert('Usuario eliminado', 'success');
          listUsersApi();
        } catch (error) {
          showAlert(errorHelper(error), 'error');
        }
      };
    
      const handleDone = async (id: number, status: string) => {
        try {
          const confirmed = window.confirm(
            '¿Estas seguro de que quieres cambiar el estado?'
          );
          if (!confirmed) return;
    if (status === 'active') {
        status = 'inactive';
    } else {
        status = 'active';
    }
          await axios.patch(`/users/${id}`, { status:  status});
          showAlert('Usuario modificado', 'success');
          listUsersApi();
        } catch (error) {
          showAlert(errorHelper(error), 'error');
        }
      };
    
      return (
        <Box sx={{ width: '100%' }}>
          {/* Header con titulo y boton agregar */}
          <UsersHeader handleOpenCreateDialog={handleOpenCreateDialog} />
    
          {/* Barra de herramientas con filtros y busquedas */}
          <UsersFilter
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            setSearch={setSearch}
          ></UsersFilter>
    
          {/* Tabla */}
          <UsersTabla
            users={users}
            rowCount={total}
            paginationModel={paginationModel}
            setPaginationModel={setPaginationModel}
            sortModel={sortModel}
            setSortModel={setSortModel}
            handleDelete={handleDelete}
            handleDone={handleDone}
            handleOpenEditDialog={handleOpenEditDialog}
          />
    
          {/* Dialog */}
          <UsersDialog
            open={openDialog}
            users={user}
            onClose={handleCloseDialog}
            handleCreateEdit={handleCreateEdit}
          />
        </Box>
      );
};