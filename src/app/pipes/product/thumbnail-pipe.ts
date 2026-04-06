import { Pipe, PipeTransform } from '@angular/core';
import { ImageWsDTO } from '../../core/generated/types';

@Pipe({
  name: 'thumbnail',
})
export class ThumbnailPipe implements PipeTransform {
  transform(images: ImageWsDTO[], ...args: unknown[]): Partial<ImageWsDTO> {
    if (!images || images.length === 0) {
      return { url: "", altText: "" };
    }
    const thumb = images.filter(image => image.format === 'thumbnail')[0];
    if (thumb) {
      return {...thumb, url: `https://localhost:9002${thumb.url}`};
    }
    return {
      url: "",
      altText: "",
    };
  }
}
