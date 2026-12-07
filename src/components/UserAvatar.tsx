import { useEffect, useState } from 'react';
import type { AvatarColor } from '../types/auth';
import { getUserInitials } from '../utils/avatarImage';

interface UserAvatarProps {
  firstName?: string;
  lastName?: string;
  email?: string;
  photoUrl?: string | null;
  avatarColor?: AvatarColor;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function UserAvatar({
  firstName,
  lastName,
  email,
  photoUrl,
  avatarColor = 'lime',
  size = 'sm',
  className = '',
}: UserAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photoUrl]);

  const initials = getUserInitials(firstName, lastName, email);
  const showImage = Boolean(photoUrl && !imgFailed);
  const sizeClass =
    size === 'lg' ? 'account-avatar-lg' : size === 'md' ? 'nav-user-avatar nav-user-avatar-md' : 'nav-user-avatar';

  return (
    <span
      className={`${sizeClass} ${className}`.trim()}
      data-avatar-color={avatarColor}
      aria-hidden="true"
    >
      {showImage ? (
        <img
          src={photoUrl ?? undefined}
          alt=""
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </span>
  );
}

export default UserAvatar;
