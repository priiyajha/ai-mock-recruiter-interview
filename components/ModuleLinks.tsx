import Link from 'next/link';

const ModuleLinks = () => {
    return (

        <div className="container mx-auto mt-12 px-4">

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                <div className="flex flex-col items-center justify-between rounded-xl border border-gray-700 bg-gray-900/50 p-8 shadow-2xl backdrop-blur-sm transition duration-300 hover:border-blue-500 hover:shadow-blue-500/20">

                    <div className="text-center">
                        <h3 className="mb-3 text-3xl font-extrabold text-white">
                            Student Module 🎓
                        </h3>
                        <p className="mb-8 text-lg text-black">
                            Practice interviews with real-time feedback and detailed score reports.
                        </p>
                    </div>


                    <Link href="https://ai-interview-platform-khaki.vercel.app/sign-up" legacyBehavior >
                        <a
                            className="w-full rounded-full bg-black px-10 py-4 text-center text-xl font-bold text-white shadow-lg transition duration-300 hover:bg-blue-700 hover:shadow-blue-500/50"
                            >
                            Start Interview Prep
                        </a>
                    </Link>
                </div>


                <div className="flex flex-col items-center justify-between rounded-xl border border-gray-700 bg-gray-900/50 p-8 shadow-2xl backdrop-blur-sm transition duration-300 hover:border-green-500 hover:shadow-green-500/20">

                    <div className="text-center">
                        <h3 className="mb-3 text-3xl font-extrabold text-white">
                            Recruiter Module 💼
                        </h3>
                        <p className="mb-8 text-lg text-black">
                            Set up customized screening flows and evaluate candidates at scale.
                        </p>
                    </div>

                    <Link href="https://ai-interview-scheduler-plum.vercel.app/" legacyBehavior >
                        <a
                            className="w-full rounded-full bg-black px-10 py-4 text-center text-xl font-bold text-white shadow-lg transition duration-300 hover:bg-green-700 hover:shadow-green-500/50"
                        >
                            Access Recruiter Portal
                        </a>
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ModuleLinks;