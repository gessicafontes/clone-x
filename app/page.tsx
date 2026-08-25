import Image from 'next/image';
import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Sign in to X</h2>
        <button className={styles.buttonSignInGoogle}>
          <Image src="/images/google-icon.png" alt='Google' width={470} height={470} className={styles.imageButton}/>
          <span>Sign in with google</span>
        </button>
        <div className={styles.orContainer}>
          <div className={styles.line}></div>
          <span className={styles.textOr}>or</span>
          <div className={styles.line}></div>
        </div>
        <input type='text' placeholder='Phone, Email or Username' className={styles.inputLogin} />
        <button className={styles.buttonContinue}>
          Continue
        </button>
        <button className={styles.buttonPassword}>
          Forgot password?
        </button>
        <div className={styles.signUp}>
          <span className={styles.signUpMessage}>Don&apos;t have an account?</span>
          <Link href="#" className={styles.signUpLink}>Sign Up</Link>
        </div>
      </div>
    </div>
  );
}
