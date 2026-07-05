import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useNavigate } from "react-router-dom"

export function SignupCard({ signupForm, setSignupForm, signupFormSubmit, isPending, error, ValidationError }) {
    const navigate = useNavigate();
    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle className="text-2xl font-bold">Signup</CardTitle>
                {error || ValidationError ? <p className="text-red-500">{error || ValidationError}</p> : null}
            </CardHeader>
            <CardContent>
                <form onSubmit={signupFormSubmit}  className="space-y-3">
                    <Input
                        placeholder='Email'
                        required
                        onChange={(event) => setSignupForm({ ...signupForm, email:event.target.value })}
                        value={signupForm?.email ?? ""}
                        type='email'
                        disabled={isPending}
                    />
                    <Input
                        placeholder='password'
                        required
                        onChange={(event) => setSignupForm({ ...signupForm, password: event.target.value })}
                        value={signupForm?.password ?? ""}
                        type='password'
                        disabled={isPending}
                    />
                    <Input
                        placeholder='Confirm Password'
                        required
                        onChange={(event) => { setSignupForm({ ...signupForm, confirmPassword: event.target.value }); }}
                        value={signupForm?.confirmPassword ?? ""}
                        type='password'
                        disabled={isPending}
                    />
                    <Input
                        placeholder='Name'
                        required
                        onChange={(event) => setSignupForm({ ...signupForm, name: event.target.value })}
                        value={signupForm?.name ?? ""}
                        type='text'
                        disabled={isPending}
                    />
                    <Button disabled={isPending}
                        size="lg"
                        type="submit"
                        className="w-full"
                    >
                        Continue
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex-col gap-2"> 
                <p className="text-5 text-muted-foreground mt-4">
                    Already have an account?{' '} <span onClick={() => navigate('/auth/signin')} className="underline cursor-pointer text-sky-600">Signin</span></p>
            </CardFooter>
        </Card>
    )
}