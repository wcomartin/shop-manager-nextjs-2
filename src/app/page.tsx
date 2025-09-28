'use client';
import {useAuth} from '~/hooks/useAuth';
import {SignupForm, SigninForm} from '~/app/components/AuthForms';

export default function Home() {
    const {user, loading, signout} = useAuth();

    if (loading) return <div>Loading...</div>;

    if (user) {
        return (
            <div className="p-8">
                <h1>Welcome, {user.email}!</h1>
                <button
                    onClick={signout}
                    className="mt-4 bg-red-500 text-white p-2 rounded"
                >
                    Sign Out
                </button>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-md mx-auto">
            <div className="mb-8">
                <h2 className="text-xl mb-4">Sign Up</h2>
                <SignupForm/>
            </div>

            <div>
                <h2 className="text-xl mb-4">Sign In</h2>
                <SigninForm/>
            </div>
        </div>
    );
}