/* eslint-disable react/no-unescaped-entities */
import Head from 'next/head'
import React from 'react'
import AnimatedText from '@/versions/v1/components/AnimatedText'
import Layout from '@/versions/v1/components/Layout'
import Image from 'next/image';
// import FirstImage from '../../../public/images/profile/first_image.jpg';
import FirstImage from '../../../public/images/profile/second_image.jpg';
// import ThirdImage from '../../../public/images/profile/third_image.jpg';
import AnimatedNumbers from '@/versions/v1/components/AnimatedNumbers';
import Skills from '@/versions/v1/components/Skills';
import Experience from '@/versions/v1/components/Experience';
import Education from '@/versions/v1/components/Education';
import TransitionEffect from '@/versions/v1/components/TransitionEffect';
import Certifications from '@/versions/v1/components/Certifications';
import Achievements from '@/versions/v1/components/Achievements';
import Positions from '@/versions/v1/components/Positions';

const About = () => {
    return (
        <>
            <Head>
                <title>shhiivvaam | About</title>
                <meta name="description" content="shhiivvaam shivam shivam_kumar_singh #portfolio #about" />
            </Head>
            <TransitionEffect />
            <main className='flex w-full flex-col items-center justify-center dark:text-light'>
                <Layout className='pt-16'>
                    <AnimatedText
                        text="Discipline | Efforts"
                        className='mb-16 lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8' />
                    <div className='grid w-full grid-cols-8 gap-16 sm:gap-8'>
                        <div className='col-span-3 flex flex-col items-start justify-start xl:col-span-4 md:order-2 md:col-span-8'>
                            <h2 className='mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75'>
                                About Me!
                            </h2>
                            <p className='my-4 font-medium'>
                                - Hi, I'm Shivam Kumar.
                            </p>
                            <p className='font-medium'>
                                - A Software Developer experienced in building reliable, scalable, end-to-end solutions across Web, Server, Mobile, and Cloud domains.
                            </p>
                            <p className='my-4 font-medium'>
                                - I specialise in architecting scalable, high-performance web applications using Next.js, Node.js, React, NestJS, and AWS, with strong expertise in System Design, Data Structures & Algorithms, and DevOps.
                                My expertise spans the entire development lifecycle, from clean UI design to backend APIs, database architecture, and cloud deployment.
                            </p>
                        </div>
                        <div className='col-span-3 relative h-max w-full rounded-2xl border-2 border-solid border-dark bg-light p-8
                         dark:bg-dark dark:border-light xl:col-span-4 md:order-1 md:col-span-8'>                     {/* 1.40 */}
                            <div className='absolute top-0 -right-3 -z-10 w-[102%] h-[103%] rounded-[2rem] bg-dark dark:bg-light' />
                            <Image src={FirstImage}
                                alt="shhiivvaam"
                                className='w-full h-auto rounded-2xl'
                                priority
                                sizes='(max-width: 768px) 100vw,
                                (max-width: 1200px) 50vw, 33vw'
                            />
                        </div>
                        <div className='col-span-2 flex flex-col items-end justify-between xl:col-span-8 xl:flex-row xl:items-center md:order-3'>
                            <div className='flex flex-col items-end justify-center xl:items-center'>
                                <span className='inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl'>
                                    <AnimatedNumbers value={14} duration={3000} />
                                </span>
                                <h2 className='text-lg font-medium capitalize text-dark/75 dark:text-light/75 xl:text-center md:text-lg sm:text-base xs:text-sm '>
                                    projects Completed
                                </h2>
                            </div>
                            <div className='flex flex-col items-end justify-center xl:items-center'>
                                <span className='inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl'>
                                    <AnimatedNumbers value={4} duration={3000} />
                                </span>
                                <h2 className='text-lg font-medium capitalize text-dark/75 dark:text-light/75 xl:text-center md:text-lg sm:text-base xs:text-sm '>
                                    Working Projects
                                </h2>
                            </div>
                            <div className='flex flex-col items-end justify-center xl:items-center'>
                                <span className='inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl'>
                                    <AnimatedNumbers value={3} duration={3000} />+
                                </span>
                                <h2 className='text-lg font-medium capitalize text-dark/75 dark:text-light/75 xl:text-center md:text-lg sm:text-base xs:text-sm '>
                                    years of Experience
                                </h2>
                            </div>
                        </div>
                    </div>
                    <Skills />
                    <Achievements />
                    <Positions />
                    <Experience />
                    <Education />
                    <Certifications />
                </Layout>
            </main>
        </>
    )
}

export default About