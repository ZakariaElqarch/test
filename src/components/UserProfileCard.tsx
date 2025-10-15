import React from 'react';

interface UserProfileCardProps {
  name: string;
  email: string;
  profileImageUrl?: string;
}

const UserProfileCard: React.FC<UserProfileCardProps> = ({
  name,
  email,
  profileImageUrl
}) => {
  // Use default profile image if no URL is provided
  const imageUrl = profileImageUrl || '/default-profile.png';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-sm mx-auto border border-gray-200 hover:shadow-lg transition-shadow duration-200">
      {/* Profile Image */}
      <div className="flex justify-center mb-4">
        <img
          src={imageUrl}
          alt={`${name}'s profile`}
          className="w-24 h-24 rounded-full object-cover border-4 border-gray-200 shadow-sm"
          onError={(e) => {
            // Fallback to default image if the provided URL fails to load
            e.currentTarget.src = '/default-profile.png';
          }}
        />
      </div>

      {/* User Information */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {name}
        </h2>
        <p className="text-gray-600 text-sm break-words">
          {email}
        </p>
      </div>

      {/* Optional: Add a subtle border at the bottom */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-center">
          <div className="w-8 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
