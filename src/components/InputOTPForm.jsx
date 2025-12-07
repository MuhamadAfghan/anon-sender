"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
 
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator
} from "@/components/ui/input-otp"
import { toast } from "sonner"

const FormSchema = z.object({
    codeVerif: z.string().min(6, {
      message: "Kode verifikasi berisi 6 digit.",
    }),
  })
  
  export function InputOTPForm({isLoading, handleVerificate}) {
    const form = useForm({
      resolver: zodResolver(FormSchema),
      defaultValues: {
        codeVerif: "",
      },
    })
  
    function onSubmit(data) {
      toast(
        <div>
          <h4>You submitted the following values:</h4>
          <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
            <code className="text-white">{JSON.stringify(data, null, 2)}</code>
          </pre>
        </div>
      )
    }

    return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleVerificate)} className="w-full mx-auto space-y-6 text-center">
          <FormField
            control={form.control}
            name="codeVerif"
            render={({ field }) => (
                <FormItem >
                {/* <FormLabel>One-Time Password</FormLabel> */}
                <FormControl >
                  <InputOTP maxLength={6} {...field} disabled={isLoading}>
                    <InputOTPGroup className="mx-auto">
                      <InputOTPSlot index={0}/>
                      <InputOTPSlot index={1}/>
                      <InputOTPSlot index={2}/>
                    </InputOTPGroup>
                      <InputOTPSeparator />
                    <InputOTPGroup className="mx-auto">
                      <InputOTPSlot index={3}/>
                      <InputOTPSlot index={4}/>
                      <InputOTPSlot index={5}/>
                    </InputOTPGroup>
                  </InputOTP>
                </FormControl>
                {/* <FormDescription>
                  Please enter the one-time password sent to your phone.
                </FormDescription> */}
                <FormMessage />
              </FormItem>
            )}
          />
  
          <Button disabled={isLoading} type="submit" className="w-full disabled:cursor-wait">Verifikasi</Button>
        </form>
      </Form>
    )
  }
  