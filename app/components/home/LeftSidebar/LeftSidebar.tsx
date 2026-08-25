import { FaFeather, FaRegUser, FaXTwitter } from 'react-icons/fa6';
import styles from './LeftSidebar.module.css';
import { GoHomeFill } from 'react-icons/go';
import Link from 'next/link';
import { IoSearchOutline } from 'react-icons/io5';
import { BiBell, BiEnvelope } from 'react-icons/bi';
import { BsPeople } from 'react-icons/bs';
import { TbDotsCircleHorizontal } from 'react-icons/tb';
import Image from 'next/image';
import { HiDotsHorizontal } from 'react-icons/hi';

export function LeftSidebar(){
    return (
        <aside className={styles.container}>
            <p className={styles.twitterIcon}>
                <FaXTwitter />
            </p>
            <div className={styles.links}>
                <Link href="#" className={styles.link}>
                    <GoHomeFill />
                    <span>Home</span>
                </Link>
                <Link href="#" className={styles.link}>
                    <IoSearchOutline />
                    <span>Explore</span>
                </Link>
                <Link href="#" className={styles.link}>
                    <BiBell />
                    <span>Notifications</span>
                </Link>
                <Link href="#" className={styles.link}>
                    <BiEnvelope />
                    <span>Notifications</span>
                </Link>
                <Link href="#" className={styles.link}>
                    <BsPeople />
                    <span>Communities</span>
                </Link>
                <Link href="#" className={styles.link}>
                    <FaXTwitter />
                    <span>Premium</span>
                </Link>
                <Link href="#" className={styles.link}>
                    <FaRegUser />
                    <span>Profile</span>
                </Link>
                <Link href="#" className={styles.link}>
                    <TbDotsCircleHorizontal />
                    <span>More</span>
                </Link>
            </div>
            <button className={styles.post}>
                Post
            </button>
            <button className={styles.postMobile}>
                <FaFeather />
            </button>
            <div className={styles.profile}>
                <div>
                    <Image src="/images/profile.jpg" alt='profile image' width={500} height={500}/>
                    <div className={styles.informationProfile}>
                        <p className={styles.name}>EgbonTech</p>
                        <p className={styles.hashtag}>@egbontech</p>
                    </div>
                </div>
                <HiDotsHorizontal />
            </div>
        </aside>
    )
}