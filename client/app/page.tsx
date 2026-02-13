"use client"
import { useAddUserMutation, useDeleteUserMutation, useGetUsersQuery, useUpdateUserMutation } from '@/redux/apis/login.api'
import { zodResolver } from '@hookform/resolvers/zod'
import { log } from 'console'
import React from 'react'
import { Button, Card, Col, Container, FormControl, InputGroup, Row, Table } from 'react-bootstrap'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import z from 'zod'

const Login = () => {
  const [addData] = useAddUserMutation()
  const [updateData] = useUpdateUserMutation()
  const [deleteData] = useDeleteUserMutation()
  const { data } = useGetUsersQuery()


  const loginschema = z.object({
    email: z.string().min(1),
    password: z.string().min(1),
    complete: z.boolean().optional()
  })
  type loginType = z.infer<typeof loginschema>

  const { reset, register, handleSubmit, formState: { errors } } = useForm<loginType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginschema)
  })
  const handleCreate = (values: loginType) => {
    handleAdd(values)
    reset()

  }

  const handleAdd = async (arg: loginType) => {
    try {
      await addData(arg).unwrap()
      toast.success("todo create success");

    } catch (error) {
      console.log(error);

    }
  }
  const handleUpdate = async (data: loginType) => {
    try {
      await updateData(data).unwrap()
      toast.success("todo update success");

    } catch (error) {
      console.log(error);
    }
  }
  const handleDelete = async (_id: string) => {
    try {
      await deleteData(_id).unwrap()
      toast.success("todo delete success");

    } catch (error) {
      console.log(error);

    }
  }

  return <>
    <Container className='my-3'>
      <Row>
        <Col sm={{ span: 6, offset: 3 }}  >
          <Card>
            <form onSubmit={handleSubmit(handleCreate)}>
              <FormControl type="email" {...register("email")} />
              <FormControl className='my-2' type="password" {...register("password")} />
              <Button className='w-100' variant="outline-primary" type='submit'>login</Button>
            </form>
          </Card>
        </Col>
      </Row>
    </Container>


    <Table striped bordered hover size="sm">
      <thead>
        <tr>
          <th>id</th>
          <th>emial</th>
          <th>password</th>
          <th>complete</th>
          <th>action</th>
        </tr>
      </thead>
      <tbody>
        {
          data && data.map(item => <tr key={item._id}>
            <td>{item._id}</td>
            <td>{item.email}</td>
            <td>{item.password}</td>
            <td>
              {
                item.complete ? "publish" : "un-publish"
              }
            </td>
            <td>
              {

                item.complete
                  ? <Button variant="outline-secondary" onClick={e => handleUpdate({ ...item, complete: false })}>un-publish</Button>
                  : <Button variant="outline-secondary" onClick={e => handleUpdate({ ...item, complete: true })}>publish</Button>

              }
              {
                <Button variant="outline-danger" onClick={e => handleDelete(item._id as string)}>delete</Button>
              }
            </td>
          </tr>)
        }
      </tbody>
    </Table>

  </>

}

export default Login
