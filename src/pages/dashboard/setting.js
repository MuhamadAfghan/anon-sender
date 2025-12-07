import LayoutDashboard from '@/components/dashboard/Layout'; 

export default function Settings() { 

    return (
        <LayoutDashboard titlePage={'Settings'}>
            <div className='flex flex-col gap-5'>
                <div className="w-full p-5 mx-auto mt-5 shadow bg-zinc-50 rounded-xl">
                    <div>
                        <header className='mb-5'>
                            <h1 className='mb-4 text-xl font-bold'>Informasi akun</h1>
                            <p className='text-zinc-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, consequuntur? Tenetur perspiciatis at recusandae natus nulla maiores minima ratione et?</p>
                        </header>
                        <form>
                            <div class="flex max-sm:flex-col gap-5 w-full">
                                <section>
                                    <div className="flex items-center justify-center w-40 h-40 bg-gray-200 rounded-full">
                                        <span className="text-4xl text-gray-500">JD</span>
                                    </div>
                                </section>
                                <section className='w-full'>
                                        <div className='mb-3'>
                                            <label htmlFor='current-password' className='block text-sm font-semibold text-zinc-700'>Username</label>
                                            <input type='password' id='current-password' name='current-password' className='w-full px-3 py-2 mt-1 border-none rounded-md shadow-sm focus:outline-none border-zinc-300 ' />
                                        </div>
                                        <div className='mb-3'>
                                            <label htmlFor='new-password' className='block text-sm font-semibold text-zinc-700'>Email</label>
                                            <input type='password' id='new-password' name='new-password' className='w-full px-3 py-2 mt-1 border-none rounded-md shadow-sm focus:outline-none border-zinc-300 ' />
                                        </div> 
                                        <div className='mt-5'>
                                            <button type='submit' className='px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700'>Simpan</button>
                                        </div>
                                </section> 
                            </div>
                        </form>
                    </div>
                </div>
                <div className="w-full p-5 mx-auto mt-5 shadow bg-zinc-50 rounded-xl">
                    <div>
                        <header className='mb-5'>
                            <h1 className='mb-4 text-xl font-bold'>Password</h1>
                            <p className='text-zinc-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, consequuntur? Tenetur perspiciatis at recusandae natus nulla maiores minima ratione et?</p>
                        </header>
                        <section>
                            <form>
                                <div className='mb-3'>
                                    <label htmlFor='current-password' className='block text-sm font-semibold text-zinc-700'>Kata sandi lama</label>
                                    <input type='password' id='current-password' name='current-password' className='w-full px-3 py-2 mt-1 border-none rounded-md shadow-sm focus:outline-none border-zinc-300 ' />
                                </div>
                                <div className='mb-3'>
                                    <label htmlFor='new-password' className='block text-sm font-semibold text-zinc-700'>Kata sandi baru</label>
                                    <input type='password' id='new-password' name='new-password' className='w-full px-3 py-2 mt-1 border-none rounded-md shadow-sm focus:outline-none border-zinc-300 ' />
                                </div>
                                <div className='mb-3'>
                                    <label htmlFor='confirm-password' className='block text-sm font-semibold text-zinc-700'>Konfirmasi kata sandi baru</label>
                                    <input type='password' id='confirm-password' name='confirm-password' className='w-full px-3 py-2 mt-1 border-none rounded-md shadow-sm focus:outline-none border-zinc-300 ' />
                                </div>
                                <div className='mt-5'>
                                    <button type='submit' className='px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700'>Simpan</button>
                                </div>
                            </form>
                        </section>
                    </div>
                </div>
                <div className="w-full p-5 mx-auto mt-5 text-red-500 border border-red-500 shadow bg-zinc-100 rounded-xl">
                    <div>
                        <header className='mb-5'>
                            <h1 className='flex gap-1 mb-4 text-xl font-bold text-red-500'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="25 " height="25 " fill="#f73b3b" viewBox="0 0 256 256"><path d="M215.46,216H40.54C27.92,216,20,202.79,26.13,192.09L113.59,40.22c6.3-11,22.52-11,28.82,0l87.46,151.87C236,202.79,228.08,216,215.46,216Z" opacity="0.2"></path><path d="M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z"></path></svg>
                                Hapus Akun
                            </h1>
                            <p className=''>Akun yang sudah dihapus tidak dapat dikembalikan ataupun dipulihkan. Semua pesan yang masuk, dan informasi akun akan dihapus secara permanen!!!</p>
                        </header>
                        <section>
                            <form>
                                <div className='mb-3'>
                                    <label htmlFor='current-password' className='block text-sm font-semibold '>Konfirmasi kata sandi</label>
                                    <input type='password' id='current-password' name='current-password' className='w-full px-3 py-2 mt-1 border-none rounded-md shadow-sm focus:outline-none border-zinc-300 ' />
                                </div> 
                                <div className='mt-5 '>
                                    <button type='submit' className='px-6 py-2 font-semibold text-red-500 bg-red-200 rounded-lg hover:bg-red-300'>
                                        Hapus
                                    </button>
                                </div>
                            </form>
                        </section>
                    </div>
                </div>
            </div>
        </LayoutDashboard>
    );
}