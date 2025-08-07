import { Career } from "@prisma/client";
import slugify from "slugify";
import constructUrlAndImageUploaderUtil from "../../../../utils/constructCloudinaryUrlAndUploadImage";
import { deleteFileByUrl } from "../../../../utils/unlinkExistingFile";
import { CareerRepository } from "../repository/career.repository";

// ** Get all careers from the database
const getAllCareers = async () => {
  const allCareers = await CareerRepository.getAllCareersFromDB();
  return allCareers;
};

const addNewCareer = async (careerData: Career, file: Express.Multer.File) => {
  const payloadReplica = { ...careerData };
  // making the slug from heading
  payloadReplica.slug = slugify(payloadReplica.heading, { lower: true });

  if (file) {
    // ** Upload the new image
    const uploadUrl = await constructUrlAndImageUploaderUtil(file, `careers`);
    payloadReplica.thumbnail = uploadUrl;
  }

  const newCareer = await CareerRepository.addNewCareerIntoDB(payloadReplica);
  return newCareer;
};

// ** update a career in the database
const updateCareer = async (
  jobId: string,
  careerData: Career,
  file: Express.Multer.File | undefined,
) => {
  // ** Check if the career exists
  const careerExists = await CareerRepository.checkCareerExists(jobId);
  if (!careerExists) {
    throw new Error("Career not found");
  }
  const payloadReplica = { ...careerData };
  // making the slug from heading
  if (careerData.heading) {
    payloadReplica.slug = slugify(payloadReplica.heading, { lower: true });
  }

  if (file) {
    // ** first delete the old image if exists
    await deleteFileByUrl(careerExists.thumbnail);

    // ** Upload the new image
    const uploadUrl = await constructUrlAndImageUploaderUtil(file, `careers`);
    payloadReplica.thumbnail = uploadUrl;
  }
  const updatedCareer = await CareerRepository.updateCareer(
    jobId,
    payloadReplica,
  );
  return updatedCareer;
};

// ** Delete a career from the database
const deleteCareer = async (jobId: string) => {
  // ** Check if the career exists
  const careerExists = await CareerRepository.checkCareerExists(jobId);
  if (!careerExists) {
    throw new Error("Career not found");
  }
  const deletedCareer = await CareerRepository.deleteCareerFromDB(jobId);
  return deletedCareer;
};

export const CareerServices = {
  addNewCareer,
  getAllCareers,
  deleteCareer,
  updateCareer,
};
