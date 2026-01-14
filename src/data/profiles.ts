// Profile data with personality traits for matching algorithm

export interface ProfileTraits {
  quietEnvironment: number; // 1-5 (1 = loves noise, 5 = needs silence)
  cleaningFrequency: number; // 0-4 (Never to Daily)
  smoking: string; // 'Yes', 'No', 'Occasionally'
  socialGuests: number; // 1-5 (1 = never, 5 = always)
  sleepSchedule: number; // 0-4 (9 PM to 1 AM+)
  sharingComfort: boolean; // true = comfortable sharing
  organization: number; // 1-5 (1 = messy, 5 = very organized)
  studyPreference: string; // 'Complete silence', 'Quiet background noise', 'Music okay', 'Any environment'
}

export interface Profile {
  id: number;
  name: string;
  age: number;
  image: string;
  major: string;
  university: string;
  city: string;
  ward: string;
  budget: number;
  traits: ProfileTraits;
  bio: string;
  interests: string[];
}

export const allProfiles: Profile[] = [
  {
    id: 1,
    name: "Nguyễn Minh Anh",
    age: 22,
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Computer Science",
    university: "HCMC University of Technology",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Linh Trung",
    budget: 3500000,
    traits: {
      quietEnvironment: 4, // Thích yên tĩnh
      cleaningFrequency: 3, // Dọn dẹp thường xuyên
      smoking: 'No',
      socialGuests: 2, // Ít khách
      sleepSchedule: 3, // 11 PM
      sharingComfort: true,
      organization: 4, // Gọn gàng
      studyPreference: 'Quiet background noise'
    },
    bio: "Sinh viên năm 3 ngành CNTT, thích coding và đọc sách. Tìm bạn cùng phòng hiền lành, có trách nhiệm.",
    interests: ["Coding", "Reading", "Coffee shops", "K-pop"]
  },
  {
    id: 2,
    name: "Trần Quốc Bảo",
    age: 23,
    image: "figma:asset/6515b67d9f620752768e809b2f83d15019343573.png",
    major: "Business Administration",
    university: "HCMC University of Economics",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Bình Thọ",
    budget: 4000000,
    traits: {
      quietEnvironment: 2, // Không ngại ồn
      cleaningFrequency: 2, // Dọn thỉnh thoảng
      smoking: 'Occasionally',
      socialGuests: 4, // Hay có khách
      sleepSchedule: 4, // 12 AM - 1 AM+
      sharingComfort: true,
      organization: 2, // Bừa bộn một chút
      studyPreference: 'Music okay'
    },
    bio: "Năm cuối ngành Quản trị kinh doanh. Thích giao lưu, chơi thể thao. Tìm bạn chill để ở cùng!",
    interests: ["Football", "Gym", "Partying", "Music"]
  },
  {
    id: 3,
    name: "Lê Thị Hương",
    age: 21,
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Environmental Engineering",
    university: "HCMC University of Technology",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Linh Xuân",
    budget: 3000000,
    traits: {
      quietEnvironment: 5, // Rất thích yên tĩnh
      cleaningFrequency: 4, // Dọn gần như hàng ngày
      smoking: 'No',
      socialGuests: 1, // Hiếm khi có khách
      sleepSchedule: 1, // 10 PM
      sharingComfort: false,
      organization: 5, // Cực kỳ gọn gàng
      studyPreference: 'Complete silence'
    },
    bio: "Sinh viên ngành Môi trường, yêu thiên nhiên. Sống khá nội tâm, thích sự tĩnh lặng và trật tự.",
    interests: ["Gardening", "Yoga", "Meditation", "Books"]
  },
  {
    id: 4,
    name: "Hoàng Minh Tuấn",
    age: 21,
    image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Computer Science",
    university: "University of Science HCMC",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Linh Chiểu",
    budget: 3800000,
    traits: {
      quietEnvironment: 3, // Trung bình
      cleaningFrequency: 3, // Dọn thường xuyên
      smoking: 'No',
      socialGuests: 3, // Thỉnh thoảng có khách
      sleepSchedule: 4, // 12 AM - 1 AM+
      sharingComfort: true,
      organization: 3, // Gọn gàng vừa phải
      studyPreference: 'Quiet background noise'
    },
    bio: "Developer trẻ, đam mê AI và Machine Learning. Thích cafe và làm việc nhóm!",
    interests: ["AI/ML", "Gaming", "Coffee", "Tech meetups"]
  },
  {
    id: 5,
    name: "Đặng Khánh Linh",
    age: 23,
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "International Business",
    university: "RMIT University Vietnam",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường An Phú",
    budget: 5000000,
    traits: {
      quietEnvironment: 2, // Thích sôi động
      cleaningFrequency: 2, // Dọn vừa phải
      smoking: 'No',
      socialGuests: 4, // Hay tổ chức party nhỏ
      sleepSchedule: 4, // Ngủ khuya
      sharingComfort: true,
      organization: 3, // Vừa phải
      studyPreference: 'Any environment'
    },
    bio: "Ngoại hướng, thích travel và networking. Tìm bạn cùng phòng vui vẻ, hòa đồng!",
    interests: ["Travel", "Fashion", "Networking", "Photography"]
  },
  {
    id: 6,
    name: "Vũ Hoàng Long",
    age: 22,
    image: "https://images.unsplash.com/photo-1647934786533-f3c15896410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY2OTk2NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Architecture",
    university: "HCMC University of Architecture",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Thảo Điền",
    budget: 4500000,
    traits: {
      quietEnvironment: 3, // Linh hoạt
      cleaningFrequency: 1, // Hiếm khi dọn
      smoking: 'No',
      socialGuests: 2, // Ít khách
      sleepSchedule: 4, // Thức khuya vẽ
      sharingComfort: true,
      organization: 2, // Hơi bừa
      studyPreference: 'Music okay'
    },
    bio: "Sinh viên kiến trúc, hay thức khuya để vẽ. Tìm bạn thoải mái, không kỳ vọng quá cao về dọn dẹp :D",
    interests: ["Drawing", "Art", "Design", "Music"]
  },
  {
    id: 7,
    name: "Trương Mỹ Linh",
    age: 20,
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Medicine",
    university: "University of Medicine and Pharmacy HCMC",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Bình Thạnh",
    budget: 3200000,
    traits: {
      quietEnvironment: 4, // Thích yên tĩnh để học
      cleaningFrequency: 4, // Sạch sẽ
      smoking: 'No',
      socialGuests: 2, // Ít khách vì bận học
      sleepSchedule: 2, // 11 PM - phải dậy sớm
      sharingComfort: true,
      organization: 4, // Gọn gàng
      studyPreference: 'Quiet background noise'
    },
    bio: "Sinh viên y, lịch học dày. Cần không gian yên tĩnh để học nhưng cũng thích trò chuyện thỉnh thoảng!",
    interests: ["Medicine", "Fitness", "Cooking", "Volunteering"]
  },
  {
    id: 8,
    name: "Phan Văn Nam",
    age: 24,
    image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Marketing",
    university: "HCMC Open University",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Tân Phú",
    budget: 2800000,
    traits: {
      quietEnvironment: 1, // Thích ồn ào
      cleaningFrequency: 1, // Hiếm dọn
      smoking: 'Yes',
      socialGuests: 5, // Rất nhiều khách
      sleepSchedule: 4, // Ngủ rất khuya
      sharingComfort: true,
      organization: 1, // Rất bừa
      studyPreference: 'Any environment'
    },
    bio: "Làm marketing freelance, hay tổ chức event. Sống tự do, tìm bạn cùng vibe!",
    interests: ["Events", "Nightlife", "Marketing", "Social media"]
  },
  {
    id: 9,
    name: "Ngô Thu Hà",
    age: 22,
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Graphic Design",
    university: "HCMC University of Fine Arts",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Phú Nhuận",
    budget: 3500000,
    traits: {
      quietEnvironment: 3, // Linh hoạt
      cleaningFrequency: 3, // Dọn thường xuyên
      smoking: 'No',
      socialGuests: 3, // Vừa phải
      sleepSchedule: 3, // 11 PM - 12 AM
      sharingComfort: true,
      organization: 4, // Khá gọn gàng
      studyPreference: 'Music okay'
    },
    bio: "Designer trẻ, yêu nghệ thuật và âm nhạc. Tìm bạn cùng sáng tạo và hỗ trợ nhau!",
    interests: ["Design", "Art", "Music", "Photography"]
  },
  {
    id: 10,
    name: "Lý Quang Huy",
    age: 23,
    image: "https://images.unsplash.com/photo-1647934786533-f3c15896410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY2OTk2NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Finance",
    university: "HCMC Banking University",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Bình Thạnh",
    budget: 4200000,
    traits: {
      quietEnvironment: 4, // Thích yên tĩnh
      cleaningFrequency: 4, // Sạch sẽ
      smoking: 'No',
      socialGuests: 1, // Rất ít khách
      sleepSchedule: 1, // Ngủ sớm 10 PM
      sharingComfort: false,
      organization: 5, // Rất gọn gàng
      studyPreference: 'Complete silence'
    },
    bio: "Sinh viên tài chính, kỷ luật và có trách nhiệm. Tìm bạn cùng tính cách nghiêm túc.",
    interests: ["Finance", "Running", "Reading", "Chess"]
  },
  {
    id: 11,
    name: "Đỗ Hải Yến",
    age: 21,
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Psychology",
    university: "HCMC University of Social Sciences and Humanities",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Tân Định",
    budget: 3300000,
    traits: {
      quietEnvironment: 4, // Thích yên tĩnh
      cleaningFrequency: 3, // Dọn thường xuyên
      smoking: 'No',
      socialGuests: 2, // Ít khách
      sleepSchedule: 2, // 11 PM
      sharingComfort: true,
      organization: 4, // Gọn gàng
      studyPreference: 'Quiet background noise'
    },
    bio: "Học tâm lý, thích lắng nghe và chia sẻ. Tìm bạn cùng phòng có tâm hồn đẹp!",
    interests: ["Psychology", "Books", "Music", "Cafe"]
  },
  {
    id: 12,
    name: "Bùi Minh Đức",
    age: 22,
    image: "https://images.unsplash.com/photo-1642731065790-8ac3f70b1fba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Electrical Engineering",
    university: "HCMC University of Technology",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Linh Trung",
    budget: 3600000,
    traits: {
      quietEnvironment: 3, // Linh hoạt
      cleaningFrequency: 2, // Dọn thỉnh thoảng
      smoking: 'Occasionally',
      socialGuests: 3, // Vừa phải
      sleepSchedule: 3, // 11 PM - 12 AM
      sharingComfort: true,
      organization: 3, // Vừa phải
      studyPreference: 'Music okay'
    },
    bio: "Kỹ sư điện tương lai, thích DIY và làm đồ điện tử. Tìm bạn để trao đổi kiến thức!",
    interests: ["Electronics", "DIY", "Gaming", "Technology"]
  },
  {
    id: 13,
    name: "Võ Thị Kim Ngân",
    age: 20,
    image: "https://images.unsplash.com/photo-1619253690154-d275458c650e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZlbWFsZSUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjY5OTY2MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Journalism",
    university: "HCMC University of Social Sciences and Humanities",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Bến Thành",
    budget: 3400000,
    traits: {
      quietEnvironment: 2, // Không ngại ồn
      cleaningFrequency: 3, // Dọn thường xuyên
      smoking: 'No',
      socialGuests: 4, // Hay có khách
      sleepSchedule: 3, // 11 PM - 12 AM
      sharingComfort: true,
      organization: 3, // Vừa phải
      studyPreference: 'Any environment'
    },
    bio: "Sinh viên báo chí, năng động và thích khám phá. Tìm bạn cùng trải nghiệm Sài Gòn!",
    interests: ["Writing", "Photography", "Travel", "Social issues"]
  },
  {
    id: 14,
    name: "Huỳnh Tấn Phát",
    age: 23,
    image: "https://images.unsplash.com/photo-1647934786533-f3c15896410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY2OTk2NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "Software Engineering",
    university: "FPT University HCMC",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Tân Hưng",
    budget: 4000000,
    traits: {
      quietEnvironment: 3, // Linh hoạt
      cleaningFrequency: 3, // Dọn thường xuyên
      smoking: 'No',
      socialGuests: 3, // Vừa phải
      sleepSchedule: 4, // 12 AM - 1 AM+
      sharingComfort: true,
      organization: 3, // Vừa phải
      studyPreference: 'Quiet background noise'
    },
    bio: "Software engineer, đam mê startup và công nghệ. Tìm bạn cùng chí hướng!",
    interests: ["Startup", "Coding", "Tech", "Coffee"]
  },
  {
    id: 15,
    name: "Trần Bảo Châu",
    age: 21,
    image: "https://images.unsplash.com/photo-1700577048134-8fa9991c54c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWV0bmFtZXNlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njk5NjYzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    major: "English Linguistics",
    university: "HCMC University of Foreign Languages",
    city: "Thành phố Hồ Chí Minh",
    ward: "Phường Phú Mỹ Hưng",
    budget: 3700000,
    traits: {
      quietEnvironment: 4, // Thích yên tĩnh
      cleaningFrequency: 4, // Sạch sẽ
      smoking: 'No',
      socialGuests: 2, // Ít khách
      sleepSchedule: 2, // 11 PM
      sharingComfort: true,
      organization: 4, // Gọn gàng
      studyPreference: 'Quiet background noise'
    },
    bio: "Học ngôn ngữ Anh, yêu thích văn học và du lịch. Tìm bạn để cùng practice tiếng Anh!",
    interests: ["Languages", "Books", "Travel", "Movies"]
  }
];

// Matching Algorithm
export function calculateCompatibility(
  userAnswers: Record<number, any>,
  profile: Profile
): number {
  if (!userAnswers || Object.keys(userAnswers).length === 0) {
    return Math.floor(Math.random() * 15) + 80; // Random 80-95 if no answers
  }

  let totalScore = 0;
  let maxScore = 0;

  // Question 1: Quiet environment (weight: 20)
  if (userAnswers[1] !== undefined) {
    const diff = Math.abs(userAnswers[1] - profile.traits.quietEnvironment);
    totalScore += (5 - diff) * 4; // 0-20 points
    maxScore += 20;
  }

  // Question 2: Cleaning frequency (weight: 15)
  if (userAnswers[2] !== undefined) {
    const diff = Math.abs(userAnswers[2] - profile.traits.cleaningFrequency);
    totalScore += (4 - diff) * 3.75; // 0-15 points
    maxScore += 15;
  }

  // Question 3: Smoking (weight: 25)
  if (userAnswers[3] !== undefined) {
    const userSmoking = userAnswers[3];
    const profileSmoking = profile.traits.smoking;
    if (userSmoking === profileSmoking) {
      totalScore += 25;
    } else if (
      (userSmoking === 'Occasionally' || profileSmoking === 'Occasionally')
    ) {
      totalScore += 12.5;
    }
    maxScore += 25;
  }

  // Question 4: Social/Guests (weight: 15)
  if (userAnswers[4] !== undefined) {
    const diff = Math.abs(userAnswers[4] - profile.traits.socialGuests);
    totalScore += (5 - diff) * 3; // 0-15 points
    maxScore += 15;
  }

  // Question 5: Sleep schedule (weight: 10)
  if (userAnswers[5] !== undefined) {
    const diff = Math.abs(userAnswers[5] - profile.traits.sleepSchedule);
    totalScore += (4 - diff) * 2.5; // 0-10 points
    maxScore += 10;
  }

  // Question 6: Sharing comfort (weight: 5)
  if (userAnswers[6] !== undefined) {
    if (userAnswers[6] === profile.traits.sharingComfort) {
      totalScore += 5;
    }
    maxScore += 5;
  }

  // Question 7: Organization (weight: 5)
  if (userAnswers[7] !== undefined) {
    const diff = Math.abs(userAnswers[7] - profile.traits.organization);
    totalScore += (5 - diff); // 0-5 points
    maxScore += 5;
  }

  // Question 8: Study preference (weight: 5)
  if (userAnswers[8] !== undefined) {
    const userPref = userAnswers[8];
    const profilePref = profile.traits.studyPreference;
    if (userPref === profilePref) {
      totalScore += 5;
    } else if (
      (userPref === 'Any environment' || profilePref === 'Any environment')
    ) {
      totalScore += 2.5;
    }
    maxScore += 5;
  }

  // Calculate percentage
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 75;
  
  // Ensure it's between 50-100
  return Math.max(50, Math.min(100, percentage));
}

export function getMatchedProfiles(
  userAnswers: Record<number, any>,
  minCompatibility: number = 70
): Array<Profile & { compatibility: number }> {
  return allProfiles
    .map(profile => ({
      ...profile,
      compatibility: calculateCompatibility(userAnswers, profile)
    }))
    .filter(profile => profile.compatibility >= minCompatibility)
    .sort((a, b) => b.compatibility - a.compatibility);
}
