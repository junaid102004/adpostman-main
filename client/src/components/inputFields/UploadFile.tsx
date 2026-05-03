"use client";

import React, { useState, useCallback, useMemo, useEffect } from "react";
import { UilImageUpload } from "@/icons/MaterialSymbolsCalendarToday";
import ImageCropper from "../common/ImageCropper";
import { MdCrop } from "react-icons/md";

interface UploadFileProps {
  text?: string;
  inputName: string;
  accept?: string;
  onFileChange: (files: File[] | File | null) => void;
  multipleImages?: boolean;
  maxImages?: number;
  enableCropping?: boolean;
  aspectRatio?: number;
  resImagesArray?: boolean;
  initialImage?: any[];
  height?: string;
}

interface ImageItem {
  id: string;
  original: string;
  cropped: string | null;
  file: File;
}

const UploadFile: React.FC<UploadFileProps> = ({
  text = "Upload Image",
  onFileChange,
  accept = "image/*",
  inputName,
  multipleImages = false,
  maxImages = Number.POSITIVE_INFINITY,
  enableCropping = true,
  aspectRatio,
  resImagesArray = false,
  initialImage = [],
  height,
}) => {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [currentImage, setCurrentImage] = useState<ImageItem | null>(null);
  const [pendingImages, setPendingImages] = useState<ImageItem[]>([]);

  const remainingSlots = useMemo(
    () => maxImages - images?.length,
    [maxImages, images?.length]
  );

  const processFile = useCallback((file: File): Promise<ImageItem> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          id: Date.now().toString(),
          original: e.target?.result as string,
          cropped: null,
          file: file,
        });
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const urlToBlob = useCallback(async (url: string): Promise<File> => {
    const response = await fetch(url);
    const blob = await response.blob();
    const file = new File([blob], url?.split("/")?.pop() || "image.jpg", {
      type: blob.type,
    });
    return file;
  }, []);

  useEffect(() => {
    const loadInitialImages = async () => {
      const imageItems = await Promise.all(
        initialImage.map(async (url) => {
          const file = await urlToBlob(url);
          return processFile(file);
        })
      );
      setImages(imageItems);
    };

    if (initialImage.length > 0) {
      loadInitialImages();
    }
  }, [initialImage, processFile, urlToBlob]);

  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (files) {
        const filesToProcess = Array.from(files).slice(0, remainingSlots);
        const newImages = await Promise.all(filesToProcess.map(processFile));

        if (enableCropping) {
          setPendingImages((prev) => [...prev, ...newImages]);
          setCurrentImage(newImages[0]);
        } else {
          setImages((prev) => [...prev, ...newImages]);
          const filesToSend = resImagesArray
            ? newImages.map((img) => img.file)
            : newImages[0]?.file || null;
          onFileChange(filesToSend);
        }
      }
      event.target.value = "";
    },
    [remainingSlots, enableCropping, processFile, resImagesArray, onFileChange]
  );

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const imageFiles = Array.from(files).filter((file) =>
          file.type.startsWith("image/")
        );
        const filesToProcess = imageFiles.slice(0, remainingSlots);
        const newImages = await Promise.all(filesToProcess.map(processFile));

        if (enableCropping) {
          setPendingImages((prev) => [...prev, ...newImages]);
          setCurrentImage(newImages[0]);
        } else {
          setImages((prev) => [...prev, ...newImages]);
          const filesToSend = resImagesArray
            ? newImages.map((img) => img.file)
            : newImages[0]?.file || null;
          onFileChange(filesToSend);
        }
      }
    },
    [remainingSlots, enableCropping, processFile, resImagesArray, onFileChange]
  );

  const handleCropComplete = useCallback(
    async (croppedImage: string) => {
      if (currentImage) {
        const croppedFile = await urlToBlob(croppedImage);
        const updatedImage = {
          ...currentImage,
          cropped: croppedImage,
          file: croppedFile, // Store the cropped file
        };

        setImages((prev) => {
          const updatedImages = prev.some((img) => img.id === currentImage.id)
            ? prev.map((img) =>
                img.id === currentImage.id ? updatedImage : img
              )
            : [...prev, updatedImage];

          // Send only cropped images
          const filesToSend = resImagesArray
            ? updatedImages.map((img) => img.file) // Send array of cropped files
            : updatedImage.file; // Send only the cropped file

          onFileChange(filesToSend);
          return updatedImages;
        });

        setPendingImages((prev) =>
          prev.filter((img) => img.id !== currentImage.id)
        );
        setCurrentImage(null);
      }
    },
    [currentImage, resImagesArray, onFileChange, urlToBlob]
  );

  const handleCropCancel = useCallback(() => {
    if (currentImage) {
      setPendingImages((prev) =>
        prev.filter((img) => img.id !== currentImage.id)
      );
      setCurrentImage(pendingImages[0] || null);
    }
  }, [currentImage, pendingImages]);

  const handleEdit = useCallback((image: ImageItem) => {
    setCurrentImage(image);
  }, []);

  const handleDelete = useCallback(
    (imageId: string) => {
      if (maxImages === 1 && images?.length === 1) {
        return setImages([]);
      }

      setImages((prevImages) => {
        const updatedImages = prevImages.filter((img) => img.id !== imageId);

        const filesToSend = resImagesArray
          ? updatedImages.map((img) => img.file)
          : updatedImages.length > 0
          ? updatedImages[0].file
          : null;

        onFileChange(filesToSend);
        return updatedImages;
      });
    },
    [resImagesArray, onFileChange]
  );

  return (
    <div className="relative w-full min-h-full">
      <div className="relative flex flex-col gap-0 w-full min-h-full cursor-pointer items-center justify-between rounded-xl border border-[#D9D9D9] hover:border-theme-orange transition-all duration-300">
        <label
          htmlFor={inputName}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{ height: `${height}px` }}
          className={`w-full h-[${height}px] flex flex-col justify-center items-center flex-grow`}
        >
          <div className="text-center">
            <input
              type="file"
              name={inputName}
              id={inputName}
              className="sr-only"
              accept={accept}
              onChange={handleFileChange}
              multiple={multipleImages}
            />
            <span className="mx-auto mb-0 flex h-16 w-16 items-center justify-center rounded-full">
              <UilImageUpload color="#7F8E9B" size={50} />
            </span>
            <span className="block text-lg font-medium text-sub-theme">
              {text}
            </span>
            {multipleImages && (
              <span className="block text-sm text-gray-500">{`${images?.length}/${maxImages} images uploaded`}</span>
            )}
          </div>
        </label>
        {currentImage && enableCropping && (
          <ImageCropper
            image={currentImage.original}
            onCropComplete={handleCropComplete}
            onCancel={handleCropCancel}
            aspectRatio={aspectRatio}
          />
        )}
        {maxImages !== 1 && images?.length > 0 && (
          <div className="bg-transparent p-1 w-full h-full">
            <div className="flex w-full h-full pb-1 overflow-x-auto pt-[6px] gap-2">
              {images?.map((img) => (
                <div
                  key={img.id}
                  className="min-w-[170px] w-[170px] md:w-[300px] md:min-w-auto min-h-full group relative"
                >
                  <img
                    src={img.cropped || img.original}
                    alt="Image preview"
                    className="w-full h-full object-cover rounded"
                  />
                  <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300">
                    <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {enableCropping && (
                        <button
                          type="button"
                          onClick={() => handleEdit(img)}
                          className="p-1 bg-white rounded-full hover:bg-blue-500 hover:text-white transition-colors"
                          title="Edit crop"
                        >
                          <MdCrop className="text-2xl" />
                        </button>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(img.id)}
                    className="absolute shadow-allside top-0 right-0 translate-y-[-20%] translate-x-[20%] min-h-4 min-w-4 flex justify-center items-center text-[9px] bg-white rounded-full hover:bg-red-500 hover:text-white transition-colors"
                    title="Delete image"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        {maxImages === 1 && images?.length === 1 && (
          <div className="absolute top-0 left-0 bg-transparent h-full w-full overflow-hidden">
            <div className="flex w-full h-full p-2 gap-2">
              {images?.map((img) => (
                <div
                  key={img.id}
                  className="min-w-full min-h-full group relative"
                >
                  <img
                    src={img.cropped || img.original}
                    alt="Image preview"
                    className="w-full h-full object-cover rounded"
                  />
                  <div className="w-full h-full absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300">
                    <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {enableCropping && (
                        <button
                          type="button"
                          onClick={() => handleEdit(img)}
                          className="p-1 bg-white rounded-full hover:bg-blue-500 hover:text-white transition-colors"
                          title="Edit crop"
                        >
                          <MdCrop className="text-2xl" />
                        </button>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(img.id)}
                    className="absolute shadow-allside top-0 right-0 translate-y-[-20%] translate-x-[20%] min-h-4 min-w-4 flex justify-center items-center text-[9px] bg-white rounded-full hover:bg-red-500 hover:text-white transition-colors"
                    title="Delete image"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(UploadFile);
