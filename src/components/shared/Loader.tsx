import './Loader.css';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Loader = ({ size = 'md' }: LoaderProps) => {
  return <div className={`loader loader-${size}`} />;
};
