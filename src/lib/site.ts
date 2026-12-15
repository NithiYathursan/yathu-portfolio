export const site = {
 name: 'Nithianandan Yathursan', firstName: 'Nithianandan', lastName: 'Yathursan', handle: 'NithiYathursan', brand: 'yathursan.dev', email: 'nithianandanyathursan@gmail.com', location: 'Jaffna, Sri Lanka', timeZone: 'Asia/Colombo', timeZoneLabel: 'SLST', url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000', tagline: 'Data science undergraduate building practical machine learning, analytics and data-driven solutions.', roles: ['Aspiring Data Scientist', 'Machine Learning Engineer', 'Data Analytics & Engineering', 'Open to Internships'],
} as const;
export const socials = {
 github: {label:'GitHub',href:'https://github.com/NithiYathursan'},
 linkedin: {label:'LinkedIn',href:'https://www.linkedin.com/in/nithianandan-yathursan'},
 medium: {label:'Medium',href:'https://medium.com/@nithianandanyathursan'},
};
export const socialList = [socials.linkedin,socials.github,socials.medium];
export const navLinks = [{name:'Home',href:'/#top',menuOnly:true},{name:'About',href:'/#about'},{name:'Expertise',href:'/#services'},{name:'Work',href:'/#projects'},{name:'Contact',href:'/#contact'}] as const;
