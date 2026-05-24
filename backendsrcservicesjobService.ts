import prisma from '../config/prismaClient';

export const getJobs = async (query: any) => {
  const { page = 1, limit = 10, location, employmentType, remoteOption, search } = query;
  const skip = (Number(page) - 1) * Number(limit);

  // Build dynamic where clause for filtering
  const whereClause: any = {};
  if (location) whereClause.location = { contains: location, mode: 'insensitive' };
  if (employmentType) whereClause.employmentType = employmentType;
  if (remoteOption !== undefined) whereClause.remoteOption = remoteOption === 'true';
  if (search) {
    whereClause.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { skillsRequired: { has: search } }
    ];
  }

  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where: whereClause,
      skip,
      take: Number(limit),
      orderBy: { createdAt: 'desc' },
      include: { employer: { select: { companyName: true, logo: true } } }
    }),
    prisma.job.count({ where: whereClause })
  ]);

  return { data: jobs, meta: { total, page: Number(page), limit: Number(limit) } };
};

export const createJob = async (employerId: string, jobData: any) => {
  return prisma.job.create({
    data: { ...jobData, employerId }
  });
};