'use client'

import React from 'react'
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Input,
  Checkbox,
  Button,
} from "@material-tailwind/react";

const Login = () => {
  return (
   <>
   <main className="flex min-h-screen flex-col justify-center items-center p-24">
    <Card className="min-w-96 h-full  bg-blue-gray-700/10 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-70 border shadow-md border-gray-100/20
">

      <CardBody className="flex flex-col gap-4">
        <Typography className='font-sans text-3xl font-semibold text-white antialiased' > Login</Typography>
      <Input variant="standard" label="Email" placeholder="" color='white'/>
      <Input variant="standard" label="Password" placeholder="" color='white'/>
        {/* <div className="-ml-2.5">
          <Checkbox label="Remember Me" />
        </div> */}
      </CardBody>
      <CardFooter className="pt-0">
        <Button  className='rounded-none  bg-black' fullWidth>
          Sign In
        </Button>
        {/* <Typography variant="small" className="mt-6 flex justify-center">
          Don&apos;t have an account?
          <Typography
            as="a"
            href="#signup"
            variant="small"
            color="blue-gray"
            className="ml-1 font-bold"
          >
            Sign up
          </Typography>
        </Typography> */}
      </CardFooter>
    </Card>
   </main>
   </>
  )
}

export default Login