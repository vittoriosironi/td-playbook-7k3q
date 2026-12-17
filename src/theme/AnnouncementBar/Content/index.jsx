import React from 'react';
import Translate from '@docusaurus/Translate';

export default function AnnouncementBarContent({className}) {
  return (
    <div className={className} style={{textAlign: 'center', padding: '5px 8px', fontSize: '85%'}}>
      <strong><Translate id="td.playbook.draftLabel">Bozza</Translate></strong>
      {' · '}
      <Translate id="td.playbook.draftNotice">Il playbook è in revisione</Translate>
    </div>
  );
}
