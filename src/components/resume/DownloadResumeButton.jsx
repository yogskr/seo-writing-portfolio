import { heroData } from "../../data";
import { Icon } from "../icon/Icon";

export function DownloadResumeButton() {
  return (
    <a
      href={heroData.downloadResume.link}
      className="button grow border border-line bg-tile-raised hover:bg-line md:grow-0"
    >
      <Icon name="download" />
      {heroData.downloadResume.title}
    </a>
  );
}
